# Portfolio — Aayush Gandhi

Next.js + TypeScript + Tailwind portfolio. Dark theme, minimal and professional, with scroll-triggered section animations and recruiter-optimized content.

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Deploy (e.g. Vercel)

Connect the repo to [Vercel](https://vercel.com); the project is configured for zero-config deploy. Add your portfolio URL to `content/links.md` and `src/data/site.ts` when ready.

## Content

- **Copy:** Edit `src/data/site.ts` for experience, projects, publication, links, and leadership. Optional: keep `content/*.md` in sync for reference.
- **SEO:** Title, description, and Open Graph are in `src/app/layout.tsx` (`metadata`).

## Tech stack

- **Next.js 14** (App Router), **TypeScript**, **Tailwind CSS**
- **Font:** Inter (next/font)
- **Theme:** Dark (CSS variables in `src/app/globals.css`)

## Features

- Dark theme with cyan accent
- Sticky header with mobile menu
- Smooth scroll and scroll-triggered fade-in for sections
- Skip-to-content link (accessibility)
- Semantic HTML and ARIA where needed
- Static export-friendly (single page)
