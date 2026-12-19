import { HiOutlineAcademicCap, HiOutlineBookOpen, HiOutlineMapPin } from "react-icons/hi2";
import { education } from "@/lib/data";
import { Section } from "./ui";
import { Reveal } from "./Reveal";

/** Vertical timeline: a line on the left joins one dot per qualification, newest first. */
export function Education() {
  return (
    <Section id="education" eyebrow="05 / Education" title="Education">
      <ol className="relative max-w-4xl space-y-5 border-l border-line pl-8 sm:pl-10">
        {education.map((entry, index) => {
          const current = index === 0;
          const Icon = current ? HiOutlineAcademicCap : HiOutlineBookOpen;
          return (
            <li key={entry.title} className="relative">
              {/* dot on the timeline line */}
              <span
                aria-hidden
                className={`absolute -left-[51px] top-6 flex size-9 items-center justify-center rounded-full border sm:-left-[59px] ${
                  current ? "border-accent bg-accent text-accent-fg" : "border-line bg-surface text-muted"
                }`}
              >
                <Icon className="size-[18px]" />
              </span>

              <Reveal
                className={`rounded-xl border bg-surface p-5 transition-colors duration-200 hover:border-muted/40 sm:p-6 ${
                  current ? "border-accent/40" : "border-line"
                }`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="min-w-0">
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">{entry.level}</p>
                    <h3 className="mt-1.5 text-lg font-semibold leading-snug">{entry.title}</h3>
                    {entry.field && <p className="mt-1 text-fg/90">{entry.field}</p>}
                    <p className="mt-2 text-muted">{entry.institution}</p>
                    <p className="mt-1 flex items-center gap-1.5 text-sm text-muted">
                      <HiOutlineMapPin className="size-4 shrink-0" aria-hidden />
                      {entry.place}
                    </p>
                  </div>

                  {entry.badge.kind === "score" ? (
                    <p className="flex shrink-0 items-baseline gap-1.5 self-start rounded-lg border border-line bg-surface-2 px-3 py-1.5">
                      <span className="font-mono text-lg font-semibold text-fg">{entry.badge.label}</span>
                      <span className="text-xs text-muted">score</span>
                    </p>
                  ) : (
                    <p className="shrink-0 self-start rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-sm font-medium text-accent">
                      {entry.badge.label}
                    </p>
                  )}
                </div>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
