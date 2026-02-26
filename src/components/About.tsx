"use client";

import { Section } from "./Section";

export function About() {
  return (
    <Section id="about" className="border-t border-border bg-card/50 px-6 py-16 md:py-24" aria-labelledby="about-heading">
      <div className="mx-auto max-w-4xl">
        <h2 id="about-heading" className="mb-8 text-2xl font-semibold text-foreground sm:text-3xl">
          About
        </h2>
        <div className="space-y-4 text-muted">
          <p>
            I&apos;m <strong className="text-foreground">Aayush Gandhi</strong>, an MS in Computer Science student at{" "}
            <strong className="text-foreground">Stevens Institute of Technology</strong> (expected 2026), with a B.E. in
            Computer Engineering from India. I focus on building user-facing applications with clean, maintainable code
            and have experience across the stack.
          </p>
          <p>
            I completed <strong className="text-foreground">two internships</strong>: first at Glysis Software (React,
            responsive UI, API integration, performance), then at Spigot, where I single-handedly designed and
            developed a <strong className="text-foreground">full-stack HRMS</strong> from wireframes—MERN stack with
            PostgreSQL, Chart.js, and Tailwind—as a portfolio piece for the company. At Spigot I was the{" "}
            <strong className="text-accent">only intern offered a full-time position</strong>, and the offer came{" "}
            <strong className="text-foreground">before my internship period ended</strong>. During the same period I{" "}
            <strong className="text-foreground">co-founded QuadraBytes</strong>, an IT startup offering web
            development, digital marketing, e-commerce, and UI/UX services.
          </p>
          <p>
            I&apos;m comfortable with <strong className="text-foreground">TypeScript, JavaScript, React, Redux
            Toolkit, Tailwind, Bootstrap</strong> on the frontend, and{" "}
            <strong className="text-foreground">Node.js, Express, PostgreSQL, and MongoDB</strong> on the backend. I
            also have a <strong className="text-foreground">research publication</strong> in AI and knowledge graphs
            (Journal of Natural Remedies, 2025) and certifications in ML/AI and ethical hacking.
          </p>
          <p>
            I&apos;m looking for <strong className="text-foreground">software engineering opportunities nationwide</strong>—whether
            frontend, full-stack, or at a startup—and I&apos;m ready to contribute from day one.
          </p>
        </div>
      </div>
    </Section>
  );
}
