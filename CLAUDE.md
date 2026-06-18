# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## What this is

Marketing SPA for **UyquLab** (uyqulab.uz) — home sleep-apnea testing (HSAT) and CPAP/BiPAP device rental in Uzbekistan. Bilingual (Uzbek/Russian), mostly static content. Part of the Sokin Uyqu ecosystem.

**`Project.md` is the canonical source of truth** for all copy, brand (palette/type/logo), information architecture, and pricing. Read it before changing content, structure, or styling. Section §9 tracks open decisions; §8 the legal/medical positioning rule.

**Medical positioning rule (non-negotiable, from Project.md §8):** never present UyquLab as the diagnosing/treating entity — it provides devices + home screening; diagnosis & treatment are formalized through the Sokin Uyqu clinic. This caveat lives in FAQ, About, and footer.

## Commands

```bash
npm run dev      # local dev server
npm run build    # tsc -b (type-check) + vite build
npm run preview  # preview the production build
npm run lint     # eslint
```

No test suite — don't add one.

## Stack

React 19 · TypeScript · Vite · Tailwind CSS v4 · React Router 7 · Zustand. Import alias `@/` → `src/`.

## Architecture

**Routing (`src/router.tsx`).** Only 5 routes exist: `/` (Home), `/biz-haqimizda` (About), `/blog`, `/boglanish` (Contact), and `*` (NotFound), all under `Layout`. Note: Project.md §4 lists more "pages" (Services, Pricing, How-it-works, Doctors, FAQ) — these are **not standalone routes**. They are stacked anchor sections on the Home page, linked via `/#<id>` hash URLs. Don't create routes for them unless explicitly asked.

**Home page is config-driven (scroll-spy single page).** The home layout is a sticky vertical sidebar + stacked sections with scroll-spy highlighting. To add/reorder/remove a section you touch three coordinated places:
1. `src/config/sections.ts` — the `sectionIds` array (order = display order; the id is also the anchor/hash).
2. `src/components/home/sections/index.tsx` — `sectionContent` map: id → component.
3. `src/i18n/content.ts` — `sections` record (label + title per id) **for both languages**.

The scroll-spy is `useScrollSpy` (IntersectionObserver, active line ~30% from top) feeding `SectionNav` (sticky pills). Section blocks use `scroll-mt` to clear the sticky header.

**i18n is a single typed dictionary, not a runtime library.** All translatable copy lives in `src/i18n/content.ts` as `content = { uz, ru }`. The `Dict` interface is the contract: adding a key forces you to fill it for **both** languages or the build fails (this is the parity guarantee — keep it). Components read copy via the `useContent()` hook (`src/i18n/index.ts`), which returns the dict for the active language. Language state is a Zustand store (`src/i18n/store.ts`) persisted to `localStorage` and synced to `<html lang>`. UZ is default; RU must use proper sleep-medicine terms (see Project.md §9).

**Config vs. content split.** `src/config/site.ts` holds non-translatable data (domain, telegram/bot URLs, phone, route paths). Translatable labels live in `content.ts`. `navRoutes`/`footerRoutes` in `site.ts` align by `key`/index with entries in `content.ts` — keep them in sync.

**Brand tokens are Tailwind v4 `@theme` (`src/index.css`).** Colors/fonts/shadows are declared as CSS custom properties under `@theme`, which auto-generates utilities (`--color-blue` → `bg-blue`/`text-blue`/`border-blue`). Use these tokens (`navy`, `blue`, `ink`, `body`, `muted`, `bg`, `line`, `sky`, etc.) rather than raw hex. Reveal/fade animations (`.reveal`, `.fade-up`) and `prefers-reduced-motion` handling also live here.

## Conventions

- Components are split by role: `components/layout/` (app shell), `components/ui/` (primitives like Button, Container, PageHero), `components/home/` (home-specific). `pages/` is one file per route.
- The persistent primary CTA is the free STOP-BANG test → `site.telegramBot`. It recurs in header, hero, and mid-page bands.
- Several values are launch placeholders (phone in `site.ts`, exact branch addresses) — marked with TODO; don't invent real ones.
