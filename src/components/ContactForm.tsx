"use client";

import { useState, type FormEvent } from "react";
import { limits, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";
import { buttonClass } from "./ui";

type Status = { kind: "idle" | "sending" } | { kind: "success" | "error"; message: string };

const empty: ContactInput = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ kind: "idle" });

  function update(field: keyof ContactInput, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }));
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setStatus({ kind: "idle" });
      return;
    }

    setStatus({ kind: "sending" });
    // "website" is a hidden trap field: people never fill it, spam bots often do.
    const website = new FormData(event.currentTarget).get("website");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, website }),
      });
      const data = (await res.json().catch(() => ({}))) as { error?: string; errors?: ContactErrors };
      if (!res.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus({ kind: "error", message: data.error ?? "Something went wrong. Please try again." });
        return;
      }
      setValues(empty);
      setStatus({ kind: "success", message: "Thanks! Your message was sent. I will reply by email soon." });
    } catch {
      setStatus({ kind: "error", message: "Network error. Check your connection and try again." });
    }
  }

  const field = (name: keyof ContactInput, label: string, props: { type?: string; autoComplete?: string } = {}) => (
    <div>
      <label htmlFor={`contact-${name}`} className="block text-sm font-medium">
        {label}
      </label>
      {name === "message" ? (
        <textarea
          id={`contact-${name}`}
          name={name}
          rows={6}
          maxLength={limits.message}
          value={values[name]}
          onChange={(e) => update(name, e.target.value)}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
          className={inputClass(!!errors[name])}
        />
      ) : (
        <input
          id={`contact-${name}`}
          name={name}
          type={props.type ?? "text"}
          autoComplete={props.autoComplete}
          maxLength={limits[name]}
          value={values[name]}
          onChange={(e) => update(name, e.target.value)}
          aria-invalid={!!errors[name]}
          aria-describedby={errors[name] ? `contact-${name}-error` : undefined}
          className={inputClass(!!errors[name])}
        />
      )}
      {errors[name] && (
        <p id={`contact-${name}-error`} className="mt-1.5 text-sm text-red-400">
          {errors[name]}
        </p>
      )}
    </div>
  );

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-5 rounded-2xl border border-line bg-surface p-6 sm:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name", { autoComplete: "name" })}
        {field("email", "Email", { type: "email", autoComplete: "email" })}
      </div>
      {field("subject", "Subject")}
      {field("message", "Message")}

      {/* Hidden from people and screen readers; only bots fill it in. */}
      <div aria-hidden className="absolute -left-[9999px]">
        <label htmlFor="contact-website">Website</label>
        <input id="contact-website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <button type="submit" disabled={status.kind === "sending"} className={`${buttonClass("primary")} w-full disabled:opacity-60 sm:w-auto`}>
        {status.kind === "sending" ? "Sending…" : "Send message"}
      </button>

      <p role="status" aria-live="polite" className="min-h-6 text-sm">
        {status.kind === "success" && <span className="text-emerald-300">{status.message}</span>}
        {status.kind === "error" && <span className="text-red-400">{status.message}</span>}
      </p>
    </form>
  );
}

function inputClass(invalid: boolean) {
  return `mt-2 block w-full rounded-lg border bg-bg px-3.5 py-2.5 text-base text-fg outline-none transition-colors placeholder:text-muted/60 focus:border-accent ${
    invalid ? "border-red-400/70" : "border-line"
  }`;
}
