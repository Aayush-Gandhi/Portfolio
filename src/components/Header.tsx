"use client";

import { useState } from "react";
import Link from "next/link";
import { site, navLinks } from "@/data/site";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-4xl items-center justify-between px-6 py-4" aria-label="Main">
        <Link
          href="#"
          className="text-lg font-semibold text-foreground transition-colors hover:text-accent"
          onClick={() => setOpen(false)}
        >
          {site.name}
        </Link>
        <ul className="hidden gap-8 md:flex">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="text-sm text-muted transition-colors hover:text-accent focus-visible:text-accent"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
        <button
          type="button"
          className="flex flex-col gap-1.5 rounded p-2 text-muted hover:text-foreground focus-visible:text-accent md:hidden"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-menu"
        >
          <span className={`h-0.5 w-5 bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-0.5 w-5 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-0.5 w-5 bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>
      <div
        id="mobile-menu"
        className={`border-t border-border bg-card md:hidden ${open ? "block" : "hidden"}`}
        aria-hidden={!open}
      >
        <ul className="flex flex-col gap-0 px-6 py-4">
          {navLinks.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                className="block py-3 text-muted transition-colors hover:text-accent"
                onClick={() => setOpen(false)}
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </header>
  );
}
