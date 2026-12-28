# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev          # Start dev server with Turbopack at http://localhost:3000
npm run build        # Production build
npm test             # Run all tests once (vitest run)
npm run test:watch   # Run tests in watch mode

# Run a single test file
npx vitest run __tests__/Hero.test.tsx

# Type check
npx tsc --noEmit
```

## Business

Rice mill service (Xay Xát Lúa Gạo) located in Long Thuận, Tây Ninh, Vietnam. Services: buying/selling rice paddy (buys sun-dried paddy only, no fresh paddy; does not sell seed), selling rice/bran/broken rice, milling rice and corn, paddy storage with scheduled milling, home support. Phone: 0387 619 723. Open daily 6:00--18:00.

## Architecture

Single-page Next.js 15 (App Router) site. No database, no API routes -- pure static rendering.

**Content centralization:** All UI strings (Vietnamese) live in `lib/content.ts` as named exports (`site`, `hero`, `serviceSection`, `services`, `contact`, `nav`, `footer`). Components import from there and never hardcode text. To change any copy, edit only `lib/content.ts`.

**Component layout:**
- `app/layout.tsx` -- root layout, renders `<Navbar />` globally above all pages
- `app/page.tsx` -- composes the page: `<main>` wrapping Hero + Services + Contact, then `<Footer />` as a sibling outside `<main>`
- `components/` -- one file per section (Navbar, Hero, Services, Contact, Footer), plus the inline SVG drawings (`MillScene`, `TinRoof`, `Icons`); all are server components

**Styling:** Tailwind CSS v4 with CSS-based theme config (no `tailwind.config.ts`). Theme tokens defined in `app/globals.css` under `@theme {}`. Brand colors: `bg-(--color-brand-green)` (#2b5a48), `text-(--color-brand-gold)` (#e3b23c), `bg-(--color-brand-light)` (#efeadb), plus `brand-red`, `brand-wood`, `brand-ink`, `brand-floor`. Fonts load through `next/font` in `app/layout.tsx`: Paytone One (`font-display`, signboard lettering) and Be Vietnam Pro (body).

**Visual direction:** `MillScene` is drawn from a photo of the mill's real machine (weathered timber frame and sieve box, twin-leg elevator, big flywheel, red hopper huller, red sacks, brick wall); keep it recognisable. Overall look: a countryside mill house -- tin roof, hand-painted signboard, limewashed wall, cement floor. Keep it plain: flat paint colors, square corners, drawn SVG icons; no gradients, glass effects, pills or emoji. Opacity modifiers work with named Tailwind colors (`bg-white/10`) but not with CSS variable references.

**Testing:** Vitest + React Testing Library + jsdom. Globals (`test`, `expect`) enabled via `globals: true` in `vitest.config.ts` and typed via `"types": ["vitest/globals"]` in `tsconfig.json`. The `@` alias resolves to the project root. `vitest.setup.ts` imports `@testing-library/jest-dom/vitest`.

**Scroll behavior:** Navbar is fixed (`z-50`). Sections `#dich-vu` and `#lien-he` use `scroll-mt-14` so the navbar doesn't overlap anchor targets. Hero uses `pt-14` to clear the navbar.

**External links:** The map link in `Contact.tsx` goes to Google Maps with `target="_blank" rel="noopener noreferrer"`.

**Deployment:** `next.config.ts` sets `output: 'export'`, so `npm run build` writes a static site to `out/` (`next start` does not work). Cloudflare Workers Builds runs the build, then `npx wrangler deploy`, which uploads `out/` as configured in `wrangler.jsonc`. Without that file wrangler tries to set up OpenNext and fails.

**Site icons:** `app/icon.svg` is the source drawing (rice ear on signboard green). `app/favicon.ico`, `app/apple-icon.png` and `public/icon-{192,512}.png` (used by `app/manifest.ts`) are rendered from it; re-render them if the SVG changes.

**Link preview:** `public/chia-se.png` (1200x630) is a screenshot of the hero without the navbar and buttons, wired up through `openGraph` in `app/layout.tsx`; retake it if the hero changes. The public address is `site.url` in `lib/content.ts`.
