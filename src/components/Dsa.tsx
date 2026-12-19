import { FaGithub } from "react-icons/fa6";
import { SiLeetcode } from "react-icons/si";
import { HiArrowUpRight } from "react-icons/hi2";
import { dsa, links } from "@/lib/data";
import { ButtonLink, Section, Tag } from "./ui";
import { Reveal } from "./Reveal";

export function Dsa() {
  return (
    <Section id="dsa" eyebrow="04 / Problem Solving" title="Data structures & algorithms">
      <Reveal>
        <p className="max-w-3xl text-base leading-relaxed text-muted sm:text-lg">{dsa.intro}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <ButtonLink href={links.leetcode} external variant="primary">
            <SiLeetcode className="size-4" aria-hidden /> LeetCode profile
          </ButtonLink>
          <ButtonLink href={dsa.repos[0].href} external>
            <FaGithub className="size-4" aria-hidden /> Solutions on GitHub
          </ButtonLink>
        </div>
      </Reveal>

      <div className="mt-10 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* Left: repositories + topics */}
        <div className="space-y-6">
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {dsa.repos.map((repo) => (
              <li key={repo.name}>
                <Reveal className="h-full">
                  <a
                    href={repo.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col rounded-xl border border-line bg-surface p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/50"
                  >
                    <span className="flex items-center justify-between gap-3">
                      <span className="flex items-center gap-2 font-mono text-sm font-semibold">
                        <FaGithub className="size-4 text-muted" aria-hidden />
                        {repo.name}
                      </span>
                      <HiArrowUpRight className="size-4 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
                    </span>
                    <span className="mt-2 text-sm leading-relaxed text-muted">{repo.description}</span>
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </Reveal>
              </li>
            ))}
          </ul>

          <Reveal className="rounded-xl border border-line bg-surface p-5">
            <h3 className="font-semibold">Topics practised</h3>
            <ul className="mt-4 flex flex-wrap gap-2" aria-label="DSA topics practised">
              {dsa.topics.map((topic) => (
                <Tag key={topic}>{topic}</Tag>
              ))}
            </ul>
          </Reveal>
        </div>

        {/* Right: selected problems with the technique used */}
        <Reveal className="rounded-xl border border-line bg-surface p-5 sm:p-6">
          <h3 className="font-semibold">Selected solutions</h3>
          <p className="mt-1 text-sm text-muted">The pattern each solution uses. Open any one to read the code.</p>
          <ol className="mt-5 divide-y divide-line">
            {dsa.problems.map((problem, i) => (
              <li key={problem.folder}>
                <a
                  href={problem.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-4 py-3.5 transition-colors"
                >
                  <span className="mt-0.5 font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-medium text-fg transition-colors group-hover:text-accent">{problem.name}</span>
                    <span className="mt-0.5 block font-mono text-xs text-muted">{problem.technique}</span>
                  </span>
                  <HiArrowUpRight className="mt-1 size-4 shrink-0 text-muted transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" aria-hidden />
                  <span className="sr-only"> (solution on GitHub, opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  );
}
