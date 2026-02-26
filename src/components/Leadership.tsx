"use client";

import { leadership, certifications } from "@/data/site";
import { Section } from "./Section";

export function Leadership() {
  return (
    <Section
      id="leadership"
      className="border-t border-border bg-card/50 px-6 py-16 md:py-24"
      aria-labelledby="leadership-heading"
    >
      <div className="mx-auto max-w-4xl">
        <h2 id="leadership-heading" className="mb-8 text-2xl font-semibold text-foreground sm:text-3xl">
          Leadership & activities
        </h2>
        <ul className="mb-10 list-inside list-disc space-y-2 text-muted">
          {leadership.map((item, i) => (
            <li key={i}>{item}</li>
          ))}
        </ul>
        <h3 className="mb-4 text-lg font-medium text-foreground">Certifications</h3>
        <ul className="list-inside list-disc space-y-1 text-muted">
          {certifications.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
