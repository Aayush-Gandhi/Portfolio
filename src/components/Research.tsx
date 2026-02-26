"use client";

import { publication } from "@/data/site";
import { Section } from "./Section";

export function Research() {
  return (
    <Section
      id="research"
      className="border-t border-border px-6 py-16 md:py-24"
      aria-labelledby="research-heading"
    >
      <div className="mx-auto max-w-4xl">
        <h2 id="research-heading" className="mb-4 text-2xl font-semibold text-foreground sm:text-3xl">
          Research
        </h2>
        <p className="mb-8 text-muted">
          Published work in AI and knowledge graphs.
        </p>
        <article className="rounded-xl border border-border bg-card/50 p-6 transition-colors hover:border-accent/40">
          <h3 className="text-lg font-semibold text-foreground">
            {publication.title}
          </h3>
          <p className="mt-2 text-sm text-muted">
            {publication.journal}, {publication.year}.
          </p>
          <a
            href={publication.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-medium text-accent transition-colors hover:text-accent-hover focus-visible:underline"
          >
            Read the paper →
          </a>
        </article>
      </div>
    </Section>
  );
}
