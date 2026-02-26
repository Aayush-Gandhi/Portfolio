"use client";

import { projects } from "@/data/site";
import { Section } from "./Section";

export function Projects() {
  return (
    <Section
      id="projects"
      className="border-t border-border bg-card/50 px-6 py-16 md:py-24"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-4xl">
        <h2 id="projects-heading" className="mb-4 text-2xl font-semibold text-foreground sm:text-3xl">
          Projects
        </h2>
        <p className="mb-12 text-muted">
          Featured work—from full-stack HRMS to startup and product builds. More on{" "}
          <a
            href="https://github.com/Aayush-Gandhi"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent transition-colors hover:text-accent-hover focus-visible:underline"
          >
            GitHub
          </a>
          .
        </p>
        <ul className="grid gap-6 sm:grid-cols-1 md:grid-cols-2">
          {projects.map((project) => (
            <li
              key={project.id}
              className="group flex flex-col rounded-xl border border-border bg-card p-6 transition-all hover:border-accent/40 hover:shadow-lg hover:shadow-accent/5"
            >
              <h3 className="text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <p className="mt-2 flex-1 text-sm text-muted">{project.oneLiner}</p>
              <ul className="mt-3 list-inside list-disc space-y-0.5 text-xs text-muted">
                {project.bullets.slice(0, 2).map((b, i) => (
                  <li key={i}>{b}</li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="rounded-md bg-border/80 px-2 py-0.5 text-xs text-muted"
                  >
                    {t}
                  </span>
                ))}
              </div>
              <div className="mt-4 flex gap-4">
                {project.link && (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:underline"
                  >
                    Live site →
                  </a>
                )}
                {project.github && (
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:underline"
                  >
                    GitHub →
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
