import { about } from "@/lib/data";
import { Section } from "./ui";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <Section id="about" eyebrow="01 / About" title="About me">
      <Reveal className="max-w-3xl space-y-5 text-base leading-relaxed text-muted sm:text-lg">
        {about.map((paragraph) => (
          <p key={paragraph.slice(0, 24)}>{paragraph}</p>
        ))}
      </Reveal>
    </Section>
  );
}
