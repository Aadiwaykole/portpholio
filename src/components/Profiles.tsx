import { HiArrowUpRight } from "react-icons/hi2";
import { Section } from "./ui";
import { Reveal } from "./Reveal";
import { socials } from "./SocialLinks";

const captions: Record<string, string> = {
  GitHub: "Source code for my projects and practice repositories",
  LinkedIn: "Professional profile and updates",
  LeetCode: "Data structures and algorithms practice",
};

export function Profiles() {
  return (
    <Section id="profiles" eyebrow="05 / Profiles" title="Coding profiles">
      <ul className="grid gap-4 sm:grid-cols-3">
        {socials.map(({ name, href, Icon }) => (
          <li key={name}>
            <Reveal className="h-full">
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full flex-col rounded-xl border border-line bg-surface p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent/50"
              >
                <span className="flex items-center justify-between">
                  <Icon className="size-8 text-fg transition-colors group-hover:text-accent" aria-hidden />
                  <HiArrowUpRight className="size-5 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                </span>
                <span className="mt-5 font-semibold">{name}</span>
                <span className="mt-1 text-sm text-muted">{captions[name]}</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
