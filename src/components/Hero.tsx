"use client";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-[85vh] flex-col justify-center px-6 pt-16 pb-24 md:min-h-[90vh]"
      aria-label="Introduction"
    >
      <div className="mx-auto max-w-4xl">
        <p
          className="mb-4 text-accent opacity-0 animate-fade-in"
          style={{ animationDelay: "0.1s", animationFillMode: "forwards" }}
        >
          Hi, I&apos;m
        </p>
        <h1
          className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-5xl md:text-6xl opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.2s", animationFillMode: "forwards" }}
        >
          Aayush Gandhi
        </h1>
        <p
          className="mb-2 text-xl text-muted sm:text-2xl opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.35s", animationFillMode: "forwards" }}
        >
          MS in Computer Science · Frontend & full-stack engineer
        </p>
        <p
          className="mb-10 max-w-2xl text-muted opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
        >
          I build products from wireframes to full-stack. At Spigot I shipped a full-stack HRMS and was the only
          intern offered full-time before the internship ended. I co-founded QuadraBytes while working there. Looking
          for software engineering roles nationwide.
        </p>
        <div
          className="flex flex-wrap gap-4 opacity-0 animate-fade-in-up"
          style={{ animationDelay: "0.65s", animationFillMode: "forwards" }}
        >
          <a
            href="#projects"
            className="rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-accent-hover focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            View projects
          </a>
          <a
            href="#contact"
            className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-accent hover:text-accent focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Get in touch
          </a>
        </div>
      </div>
    </section>
  );
}
