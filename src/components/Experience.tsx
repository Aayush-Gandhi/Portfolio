"use client";

import { experience } from "@/data/site";
import { Section } from "./Section";

export function Experience() {
  return (
    <Section
      id="experience"
      className="border-t border-border px-6 py-16 md:py-24"
      aria-labelledby="experience-heading"
    >
      <div className="mx-auto max-w-4xl">
        <h2 id="experience-heading" className="mb-10 text-2xl font-semibold text-foreground sm:text-3xl">
          Experience
        </h2>
        <p className="mb-12 text-muted">
          Two internships (Glysis → Spigot), full-time conversion at Spigot, and co-founding an IT startup in parallel.
        </p>
        <ul className="space-y-12">
          {experience.map((job, i) => (
            <li
              key={job.company}
              className="group relative rounded-xl border border-border bg-card/50 p-6 transition-colors hover:border-accent/40 hover:bg-card"
            >
              <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    {job.role}
                    <span className="text-accent"> · {job.company}</span>
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    {job.period}
                    {job.location && ` · ${job.location}`}
                  </p>
                </div>
                {"link" in job && job.link && (
                  <a
                    href={job.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 text-sm text-accent transition-colors hover:text-accent-hover focus-visible:underline sm:mt-0"
                  >
                    Visit site →
                  </a>
                )}
              </div>
              {job.highlight && (
                <p className="mt-3 rounded-md border border-accent/30 bg-accent/5 px-3 py-2 text-sm text-accent">
                  {job.highlight}
                </p>
              )}
              <ul className="mt-4 list-inside list-disc space-y-1.5 text-sm text-muted">
                {job.bullets.map((bullet, j) => (
                  <li key={j} className="pl-1">
                    {bullet}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
