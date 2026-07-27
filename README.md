# NextGen AI Jobs

An AI-powered job platform for job seekers of every background — 10th pass, 12th pass, ITI and diploma holders, graduates, engineers and freelancers. Free to apply, always.

Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, Framer Motion and the Vercel AI SDK.

## Features

| Area | What's implemented |
| --- | --- |
| Landing page | Hero with live search, category grid, trending roles, AI toolkit, trust section, testimonials, CTA |
| Job search (`/jobs`) | Full-text query, location, sector, work mode, job type, experience, education and salary-band filtering |
| Ranking | Jobs sorted by a semantic `matchScore`, surfaced per card |
| AI assistant | Floating chat widget backed by `POST /api/assistant`, streaming-ready, with a deterministic offline fallback |
| Design system | Dark-first token theme in `app/globals.css`, glassmorphic surfaces, 2-font typography, cyan/navy palette |
| Accessibility | Semantic landmarks, ARIA roles on tabs and dialogs, `sr-only` labels on every input, keyboard-safe IME handling |

## Getting started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

The assistant works with **no configuration** — it falls back to a rule-based responder grounded in the local job catalogue. To enable real model responses, add an AI Gateway key:

```bash
# .env.local
AI_GATEWAY_API_KEY=your_key_here
```

On Vercel, OIDC handles this automatically and no key is needed.

## Project structure

```
app/
  api/assistant/route.ts   AI chat endpoint (AI SDK + graceful fallback)
  jobs/page.tsx            Job search route
  layout.tsx               Fonts, metadata, viewport, theme
  globals.css              Design tokens
  page.tsx                 Landing page composition
components/
  ai-assistant.tsx         Floating chat widget
  ai-tools.tsx             AI capability grid
  hero.tsx                 Hero + search + live stats
  how-it-works.tsx         Steps + trust & safety
  job-card.tsx             Reusable listing card
  job-categories.tsx       Category grid
  job-filters.tsx          Filter sidebar
  jobs-browser.tsx         Search page client logic
  site-header.tsx          Sticky nav with mobile menu
  site-footer.tsx          CTA band + footer nav
  testimonials.tsx         Outcome quotes
lib/
  jobs.ts                  Dataset + filtering + salary formatting
  types.ts                 Domain types and filter defaults
```

## Swapping in a real backend

Everything reads through two functions, so replacing mock data is a contained change:

```ts
// lib/jobs.ts
export async function getJobs(): Promise<Job[]> {
  return db.select().from(jobsTable)
}
```

`filterJobs` is pure and can move server-side or into SQL `WHERE` clauses unchanged. `Job` in `lib/types.ts` doubles as the table shape.

## Security notes

The assistant endpoint already caps history length (20 messages) and per-message size (1500 chars), validates roles, rejects malformed JSON, and never echoes secrets. Before production, add rate limiting (e.g. Upstash Redis), authentication, and server-side validation on any write path.

## Deploy

```bash
vercel
```

Set `AI_GATEWAY_API_KEY` in project settings if you are not using OIDC.
