# Anurag Moyde — Personal Website

Production-ready personal site built with Next.js 14, TypeScript, Tailwind CSS, shadcn/ui, Framer Motion.

## Tech Stack
- Next.js 14 (App Router) + TypeScript (strict)
- Tailwind CSS + CSS variables (light/dark via next-themes)
- shadcn/ui primitives (Radix) + lucide-react
- Framer Motion (subtle animations)
- Content in TypeScript under `data/`
- SEO: per-page metadata, dynamic OG image (`/og`), sitemap/robots/manifest
- Analytics: Vercel Analytics

## Getting Started

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000

## Scripts
- `pnpm dev` — start dev server
- `pnpm build` — build
- `pnpm start` — start production
- `pnpm lint` — lint
- `pnpm format` — format with Prettier

## Content Editing
All structured content lives under `data/` and is strongly typed in `types/`.

- Add or edit experience: edit `data/experience.ts` (type `Experience`)
- Add or edit projects: edit `data/projects.ts` (type `Project`)
- Add or edit leadership: edit `data/leadership.ts` (type `Leadership`)
- Add or edit awards: edit `data/awards.ts` (type `Award`)
- Education: edit `data/education.ts` (type `Education`)

## Environment Variables
Create `.env.local` for local dev:

```
# Optional, used by /api/contact
RESEND_API_KEY=
# Optional analytics
PLAUSIBLE_DOMAIN=
```

## Deployment (Vercel)
- Push to GitHub
- Import repo in Vercel
- Framework: Next.js
- Build command: `pnpm build`
- Output: `.next`
- Add env vars as needed

## Accessibility & Performance
- Semantic HTML, focus outlines, keyboard navigation
- Prefers-reduced-motion respected (animations are minimal)
- Next/Image and route-level code splitting

## License
MIT 