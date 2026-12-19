// POST /api/contact: validates the form and emails it to you through Resend.
// Runs only on the server, so RESEND_API_KEY is never sent to the browser.
import { validateContact, type ContactInput } from "@/lib/contact";

function escapeHtml(text: string) {
  return text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
}

export async function POST(request: Request) {
  let body: Partial<ContactInput> & { website?: unknown };
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request." }, { status: 400 });
  }

  // Honeypot: real visitors leave this empty. Pretend success so bots don't retry.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return Response.json({ ok: true });
  }

  const input: ContactInput = {
    name: String(body.name ?? ""),
    email: String(body.email ?? ""),
    subject: String(body.subject ?? ""),
    message: String(body.message ?? ""),
  };
  const errors = validateContact(input);
  if (Object.keys(errors).length > 0) {
    return Response.json({ error: "Please fix the highlighted fields.", errors }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) {
    console.error("Contact form is not configured: set RESEND_API_KEY and CONTACT_TO_EMAIL.");
    return Response.json(
      { error: "The contact form isn't set up yet. Please email me directly instead." },
      { status: 503 },
    );
  }

  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        // onboarding@resend.dev works without owning a domain (delivers to your own Resend account email).
        from: "Portfolio Contact <onboarding@resend.dev>",
        to: [to],
        reply_to: email, // pressing "Reply" in your inbox answers the visitor
        subject: `[Portfolio] ${subject}`,
        text: `From: ${name} <${email}>\n\n${message}`,
        html: `<p><strong>From:</strong> ${escapeHtml(name)} &lt;${escapeHtml(email)}&gt;</p><p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
      }),
    });
    if (!res.ok) {
      console.error("Resend error", res.status, await res.text());
      return Response.json({ error: "Your message couldn't be sent. Please email me directly." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error("Resend request failed", err);
    return Response.json({ error: "Your message couldn't be sent. Please email me directly." }, { status: 502 });
  }
}
