# UyquLab — uyqulab.uz

Marketing SPA for **UyquLab** — home sleep-apnea testing (HSAT) and CPAP/BiPAP
device rental (Tashkent + Fergana Valley). Part of the Sokin Uyqu ecosystem.

📋 **Brand, content & decisions:** see [`Project.md`](./Project.md) — the single
source of truth for copy, palette, IA, and pricing.

## Stack

- React 19 + TypeScript + Vite
- Tailwind CSS v4 (tokens in `src/index.css` via `@theme`)
- React Router (SPA)

## Commands

```bash
npm run dev      # local dev server
npm run build    # type-check + production build
npm run preview  # preview the build
npm run lint     # eslint
```

## Structure

```
src/
  config/site.ts          # nav, footer, contact (single source)
  components/
    layout/               # Header, Footer, Layout (app shell)
    ui/                   # Button, Container, Logo, PageHero
  pages/                  # one file per route
  router.tsx              # route table
  index.css               # Tailwind import + brand tokens
```

Import alias: `@/` → `src/`.

## Status

Foundation only — app shell, routing, brand system, and page stubs are in place.
Full page content (Project.md §6) and the open decisions (Project.md §9) are the
next phase.
