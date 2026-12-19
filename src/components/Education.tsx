import { HiOutlineAcademicCap } from "react-icons/hi2";
import { education } from "@/lib/data";
import { Section } from "./ui";
import { Reveal } from "./Reveal";

export function Education() {
  return (
    <Section id="education" eyebrow="04 / Education" title="Education">
      <Reveal className="flex max-w-3xl gap-5 rounded-xl border border-line bg-surface p-6 sm:p-8">
        <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent">
          <HiOutlineAcademicCap className="size-6" aria-hidden />
        </span>
        <div>
          <h3 className="text-lg font-semibold">{education.degree}</h3>
          <p className="mt-1 text-fg/90">{education.branch}</p>
          <p className="mt-1 text-muted">{education.college}</p>
          <p className="mt-3 inline-block rounded-full border border-line px-3 py-0.5 text-sm text-muted">
            {education.status}
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
