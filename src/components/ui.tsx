import type { ComponentProps, ReactNode } from "react";
import { Reveal } from "./Reveal";

/** A page section with a consistent heading and spacing. */
export function Section({
  id,
  eyebrow,
  title,
  children,
}: {
  id: string;
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="border-t border-line py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-mono text-sm text-accent">{eyebrow}</p>
          <h2 id={`${id}-title`} className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl">
            {title}
          </h2>
        </Reveal>
        <div className="mt-10">{children}</div>
      </div>
    </section>
  );
}

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 text-sm font-medium transition-colors duration-200";

const variants = {
  primary: "bg-accent text-accent-fg hover:bg-accent/85",
  secondary: "border border-line bg-surface text-fg hover:border-muted/60 hover:bg-surface-2",
};

/** Link styled as a button. External links open in a new tab safely. */
export function ButtonLink({
  variant = "secondary",
  external,
  className = "",
  ...props
}: ComponentProps<"a"> & { variant?: keyof typeof variants; external?: boolean }) {
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`${base} ${variants[variant]} ${className}`}
      {...props}
    />
  );
}

export function buttonClass(variant: keyof typeof variants = "secondary") {
  return `${base} ${variants[variant]}`;
}

/** Small rounded label, used for technologies. */
export function Tag({ children }: { children: ReactNode }) {
  return (
    <li className="rounded-md border border-line bg-surface-2 px-2.5 py-1 font-mono text-xs text-muted">
      {children}
    </li>
  );
}
