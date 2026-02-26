# Portfolio recommendations — Tech stack, design, recruiter optimization

Tailored for **Aayush Gandhi**: MS CS, frontend + full-stack, two internships, Spigot conversion, QuadraBytes co-founder, nationwide US, role-flexible (SDE / frontend / startup).

---

## 1. Tech stack for building the portfolio

**Recommended: Next.js (or React) + Vercel**

- **Why:** You already use React, TypeScript, and Tailwind. Next.js gives you a fast, SEO-friendly site and deploys in one click on Vercel. Recruiters and hiring managers often open portfolios on mobile; Next.js + Vercel keeps load times low.
- **Alternatives:**
  - **Plain React + Vite** if you want minimal tooling and will host on Vercel/Netlify anyway.
  - **Astro** if you want a content-heavy, very fast static site with minimal JS.
- **Avoid** heavy CMS or backend unless you want to showcase backend skills explicitly; a static or SSG site is enough and easier to maintain.

**Suggested stack:**
- **Framework:** Next.js 14 (App Router) or React + Vite
- **Language:** TypeScript
- **Styling:** Tailwind CSS (matches your experience and keeps the site consistent with your skills)
- **Hosting:** Vercel (free tier, custom domain, good for portfolios)
- **Content:** Keep copy in markdown or JSON (as in `content/`); no CMS required for now.

---

## 2. Design direction

**Recommended: Minimal, professional, slightly startup-energy**

- **Minimal:** Clean layout, clear hierarchy, plenty of white space. Recruiters skim; dense pages hurt. One main column or a simple grid; avoid clutter.
- **Professional:** Neutral palette (e.g. dark text on light, or soft dark mode), readable font (e.g. Inter, Source Sans, or a clean serif for headings). No playful or gimmicky visuals unless you’re targeting very design-forward roles.
- **Startup-energy:** One bold accent (e.g. a single color for links/CTAs), optional subtle gradient or section dividers. Shows you can ship product without looking corporate or academic.
- **Research-friendly:** A dedicated “Research” or “Publication” block with the paper title, journal, year, and link. Keep it one short block so it doesn’t dominate.

**Avoid:** Heavy animations, auto-playing media, long paragraphs above the fold, or anything that slows down scanning (e.g. too many sections, tiny text).

**Accessibility:** Semantic HTML, focus states, contrast that passes WCAG AA. Helps everyone and signals care for quality.

---

## 3. Recruiter optimization

**First 10 seconds**
- Hero: Name + one clear title line (e.g. “MS in Computer Science · Frontend & full-stack engineer”).
- One sentence on what you do and what you want (e.g. “Building products from wireframes to full-stack. Looking for SDE roles nationwide.”).
- Primary CTA: “View projects” or “See work.” Secondary: “Resume” or “Contact.”

**Scannability**
- Use short paragraphs (2–3 lines max) and bullet points for experience and projects.
- Lead with impact: “Built full-stack HRMS from wireframes,” “Only intern offered full-time before internship ended,” “Co-founded IT startup while working full-time.”
- Bold key terms: React, TypeScript, Node.js, PostgreSQL, MERN, etc., so both humans and ATS see your stack.

**Role-flexible messaging**
- Don’t say “frontend only” or “only startups.” Use “software engineer” or “frontend & full-stack” and “open to frontend, full-stack, and startup roles nationwide.”
- In the bio, mention both product delivery (HRMS, QuadraBytes, projects) and research (publication) so you appeal to product and research-aware teams.

**Links**
- One place with all links: LinkedIn, GitHub, email, (optional) resume PDF, QuadraBytes, publication link.
- Make LinkedIn and GitHub obvious (e.g. in header/footer and in Contact).

**Resume alignment**
- Keep job titles, dates, and company names consistent with your resume. Same for degree (MS Computer Science, Stevens, expected 2026).

---

## 4. What to add vs. avoid

**Do**
- Use the content in `content/` as the single source of truth; keep resume and portfolio copy aligned.
- Include publication with correct title and link.
- Include QuadraBytes with link to https://quadrabytes.vercel.app/
- Mention “wireframes” (not “Figma”) for design-to-code work.
- Highlight Spigot conversion and internship + startup in parallel in the bio or experience.

**Don’t**
- Mention deployment, DevOps, or security for the HRMS project.
- List every small GitHub repo; one “More on GitHub” link is enough.
- Over-claim (e.g. “led 10 engineers”) if not true; your real differentiators are already strong.

---

## 5. Competitive positioning (top-tier opportunities)

- **Ownership:** You’ve owned a full-stack product (HRMS) and a startup (QuadraBytes). Frame both as “shipped and delivered,” not “helped with.”
- **Proof of performance:** “Only intern offered full-time before internship ended” is a concrete proof point—keep it visible.
- **Range:** Frontend (React, TypeScript, Tailwind) + backend (Node, Express, PostgreSQL, MongoDB) + research (publication) = you fit frontend, full-stack, and product-minded roles.
- **Initiative:** Co-founding while working full-time shows drive; one sentence in the bio is enough.

Keep the portfolio to one main page (with optional “About” and “Contact” as sections or light subpages). Most recruiters won’t click through many pages; put your best proof (experience, HRMS, QuadraBytes, publication) where they’ll see it in one scroll.
