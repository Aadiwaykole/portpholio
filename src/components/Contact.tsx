import { FaGithub, FaLinkedin } from "react-icons/fa6";
import { HiOutlineEnvelope } from "react-icons/hi2";
import { links, profile } from "@/lib/data";
import { Section } from "./ui";
import { Reveal } from "./Reveal";
import { ContactForm } from "./ContactForm";

export function Contact() {
  const rows = [
    { label: "Email", value: profile.email, href: `mailto:${profile.email}`, Icon: HiOutlineEnvelope, external: false },
    { label: "LinkedIn", value: "in/adityawaykole", href: links.linkedin, Icon: FaLinkedin, external: true },
    { label: "GitHub", value: "Aadiwaykole", href: links.github, Icon: FaGithub, external: true },
  ];

  return (
    <Section id="contact" eyebrow="07 / Contact" title="Get in touch">
      <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
        <Reveal>
          <p className="max-w-md text-muted">
            I am open to internships and full-time software engineering roles. Send a message with the form, or reach me
            directly.
          </p>
          <ul className="mt-8 space-y-3">
            {rows.map(({ label, value, href, Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex items-center gap-4 rounded-xl border border-line bg-surface p-4 transition-colors hover:border-accent/50"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-xs text-muted">{label}</span>
                    <span className="block truncate text-sm text-fg group-hover:text-accent">{value}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  );
}
