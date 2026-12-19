import type { IconType } from "react-icons";
import { HiOutlineCodeBracket, HiOutlineCpuChip, HiOutlineServerStack, HiOutlineCircleStack, HiOutlineSparkles, HiOutlineWrenchScrewdriver } from "react-icons/hi2";
import { skillGroups, type SkillGroup } from "@/lib/data";
import { Section, Tag } from "./ui";
import { Reveal } from "./Reveal";

const icons: Record<SkillGroup["icon"], IconType> = {
  frontend: HiOutlineCodeBracket,
  backend: HiOutlineServerStack,
  database: HiOutlineCircleStack,
  ai: HiOutlineSparkles,
  cs: HiOutlineCpuChip,
  tools: HiOutlineWrenchScrewdriver,
};

export function Skills() {
  return (
    <Section id="skills" eyebrow="02 / Skills" title="Technical skills">
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skillGroups.map((group) => {
          const Icon = icons[group.icon];
          return (
            <li key={group.title}>
              <Reveal className="h-full rounded-xl border border-line bg-surface p-6 transition-colors duration-200 hover:border-muted/40">
                <h3 className="flex items-center gap-2.5 font-semibold">
                  <span className="flex size-9 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  {group.title}
                </h3>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${group.title} skills`}>
                  {group.skills.map((skill) => (
                    <Tag key={skill}>{skill}</Tag>
                  ))}
                </ul>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
