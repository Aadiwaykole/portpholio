"use client";

import { useState } from "react";
import Image from "next/image";
import { FaGithub } from "react-icons/fa6";
import { HiArrowTopRightOnSquare, HiCheck } from "react-icons/hi2";
import { projects, type Project } from "@/lib/data";
import { ButtonLink, Section, Tag } from "./ui";

function StatusBadge({ status }: { status: Project["status"] }) {
  return status === "completed" ? (
    <span className="rounded-full border border-success/30 bg-success/10 px-2.5 py-0.5 text-xs font-medium text-success">
      Completed
    </span>
  ) : (
    <span className="rounded-full border border-accent/30 bg-accent/10 px-2.5 py-0.5 text-xs font-medium text-accent">
      In progress
    </span>
  );
}

function ProjectCard({ project, featured }: { project: Project; featured: boolean }) {
  return (
    <article
      className={`group h-full overflow-hidden rounded-2xl border border-line bg-surface transition-all duration-300 hover:-translate-y-1 hover:border-muted/40 hover:shadow-2xl hover:shadow-shadow ${
        project.images?.length ? "lg:grid lg:grid-cols-[1.1fr_1fr]" : ""
      }`}
    >
      {project.images && project.images.length > 0 && (
        // 1–2 screenshots: stacked full width. 3 or more: first one large, the rest side by side.
        <div className="grid grid-cols-2 content-start gap-4 border-b border-line bg-surface-2 p-4 sm:p-6 lg:border-b-0 lg:border-r">
          {project.images.map((image, i) => (
            <div
              key={image.src}
              className={`overflow-hidden rounded-lg border border-line ${
                project.images!.length < 3 || i === 0 ? "col-span-2" : ""
              }`}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width={image.width}
                height={image.height}
                sizes="(min-width: 1024px) 560px, 100vw"
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.015]"
              />
            </div>
          ))}
        </div>
      )}

      <div className="flex flex-col p-6 sm:p-8">
        <div className="flex flex-wrap items-center gap-3">
          {featured && <span className="font-mono text-xs uppercase tracking-wider text-accent">Featured</span>}
          {project.freelance && (
            <span className="rounded-full border border-accent/40 bg-accent px-2.5 py-0.5 text-xs font-medium text-accent-fg">
              Freelance · Client project
            </span>
          )}
          <StatusBadge status={project.status} />
        </div>
        <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">{project.name}</h3>
        <p className="mt-1 text-muted">{project.tagline}</p>

        <details className="mt-5"><summary className="cursor-pointer text-sm font-medium text-accent">Project details</summary>
        <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-fg/80">Problem</h4>
        <p className="mt-2 text-sm leading-relaxed text-muted">{project.problem}</p>

        <h4 className="mt-6 text-sm font-semibold uppercase tracking-wider text-fg/80">
          {project.status === "completed" ? "Key features" : "Scope"}
        </h4>
        <ul className="mt-3 space-y-2">
          {project.features.map((feature) => (
            <li key={feature} className="flex gap-2.5 text-sm leading-relaxed text-muted">
              <HiCheck className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
              {feature}
            </li>
          ))}
        </ul>

        {project.note && <p className="mt-5 text-sm text-fg/80">{project.note}</p>}

        </details>
        <ul className="mt-6 flex flex-wrap gap-2" aria-label="Technologies used">
          {project.tech.map((t) => (
            <Tag key={t}>{t}</Tag>
          ))}
        </ul>

        {(project.github || project.demo) && (
          <div className="mt-auto flex flex-wrap gap-3 pt-7">
            {project.github && (
              <ButtonLink href={project.github} external aria-label={`${project.name} source code on GitHub (opens in a new tab)`}>
                <FaGithub className="size-4" aria-hidden /> Source code
              </ButtonLink>
            )}
            {project.demo && (
              <ButtonLink href={project.demo} external variant="primary" aria-label={`${project.name} live demo (opens in a new tab)`}>
                <HiArrowTopRightOnSquare className="size-4" aria-hidden /> Live demo
              </ButtonLink>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

export function Projects() {
  const [filter, setFilter] = useState("All");
  const visible = projects.filter(project =>
    filter === "All" || project.status === (filter === "Completed" ? "completed" : "in-progress")
  );
  return (
    <Section id="projects" eyebrow="01 / Projects" title="Selected work">
      <div className="mb-6 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {["All", "Completed", "In progress"].map(label => (
          <button key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}
            className="cursor-pointer rounded-full border border-line px-4 py-2.5 text-sm hover:border-accent aria-pressed:bg-accent aria-pressed:text-accent-fg">
            {label}
          </button>
        ))}
      </div>
      <p className="sr-only" aria-live="polite">{visible.length} projects</p>
      <ul className="grid gap-6 lg:grid-cols-2">
        {visible.map(project => (
          <li key={project.name} className={project.status === "completed" ? "lg:col-span-2" : ""}>
            <ProjectCard project={project} featured={project === projects[0]} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
