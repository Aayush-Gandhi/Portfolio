"use client";

import { site } from "@/data/site";
import { Section } from "./Section";

export function Contact() {
  return (
    <Section
      id="contact"
      className="border-t border-border px-6 py-16 md:py-24"
      aria-labelledby="contact-heading"
    >
      <div className="mx-auto max-w-4xl">
        <h2 id="contact-heading" className="mb-4 text-2xl font-semibold text-foreground sm:text-3xl">
          Get in touch
        </h2>
        <p className="mb-10 text-muted">
          Open to software engineering roles nationwide—frontend, full-stack, or startup. Let&apos;s connect.
        </p>
        <ul className="flex flex-wrap gap-6">
          <li>
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              <span className="text-muted">Email</span>
              <span>{site.email}</span>
            </a>
          </li>
          <li>
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              <span className="text-muted">Phone</span>
              <span>{site.phone}</span>
            </a>
          </li>
          <li>
            <a
              href={site.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              LinkedIn →
            </a>
          </li>
          <li>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-4 py-3 text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:border-accent focus-visible:ring-2 focus-visible:ring-accent/50"
            >
              GitHub →
            </a>
          </li>
        </ul>
      </div>
    </Section>
  );
}
