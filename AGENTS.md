# School Publication Project Rules

## Tech Stack
- Astro (`.astro` components in `src/components/`, pages in `src/pages/`)
- TypeScript (`interface Props` on all components), scoped `<style>` CSS, minimal vanilla JS.
- Content data lives in `src/data/` (stories, sections, videos) — placeholder content until Markdown collections in `src/content/` are populated.
- `scripts/generate-site.js` is a legacy Node static generator (not the primary build path). Use `npm run build` (Astro).

## Components (`src/components/`)
- `Layout.astro` — page shell: `<html>`, `<head>` with early theme script, skip link, `<header>` slot, `<main id="main">`, `<footer>` slot.
- `Masthead.astro` — sticky navy header with crest, wordmark, section nav, search/mobile menu, and `ThemeToggle`.
- `ThemeToggle.astro` — sun/moon dark-theme toggle. Persists to `localStorage`, respects `prefers-color-scheme`, sets `data-theme` on `<html>` before paint.
- `Footer.astro` — navy footer with sections, contact, socials.
- `StoryCard.astro` — story card with `variant` (`standard`, `compact`, `lead`) and `numbered` prop.
- `Photo.astro` — illustrative image wrapper with "ILLUSTRATIVE IMAGE" overlay.
- `IssueBand.astro` — current issue promo card.
- `VideoSection.astro` — video grid with click-to-play overlays.
- `BreakingTicker.astro` — scrolling news ticker.

## Brand Design Tokens (Strict)
Defined in `src/styles/global.css` under `:root`.

- **Colors (light)**:
  - Navy (Ink / Primary): `#0F2342`
  - Paper (Background): `#FFFDF8`
  - Gold (Dark backgrounds / borders): `#FBBF24` and `#F59E0B`
  - Dark Gold (Labels/accents on `#FFFDF8` paper): `#8A6D1F`
  - Light Blue (Secondary tags/highlights): `#BFDBFE`
- **Fonts**:
  - Headlines, pull quotes, drop caps: `'Playfair Display', serif`
  - UI, navigation, kickers, bylines, body copy: `'Montserrat', sans-serif`
- **Dark theme** (`[data-theme="dark"]` in `global.css`):
  - Swaps `--base`/`--surface`/`--ink`/`--ink-2`/`--line` to navy variants; keeps gold as accent.
  - Toggle lives in `Masthead.astro` header tools.

## Layout Conventions
- **Homepage** (`src/pages/index.astro`): Newspaper broadsheet front page — navy flag masthead with edition info + issue CTAs above the fold, dominant lead story (left) with secondary stories + issue band (right sidebar), then "Inside This Edition" desk cards for all 8 sections, video section, newsletter band.
- **Article pages** (`src/pages/article/[slug].astro`): Two-column reading layout — main content (68ch measure, drop cap, reading progress bar) + sticky rail on desktop (back to section, share buttons, related stories, mini newsletter). Mobile: sticky bottom share bar.
- **Section pages** (`src/pages/section/[slug].astro`): Desk layout with lead feature + story grid.
- All pages use `wrap` class (`max-width: 1200px`) and `color-scheme: light`.

## Workflow Rules
1. Check existing CSS variables and components before writing new styles.
2. After any visual or layout change, inspect `http://localhost:4321` using the `browser` skill at desktop (`1440x900`) and mobile (`390x844`) viewports to fix spacing, contrast, or overflow issues.
3. **Local preview**: `npm run build` then serve `dist/` statically (e.g. `npx serve dist -l 4321`). Do NOT use `npm run preview` — the `@astrojs/netlify` adapter does not support it, and `npm run dev` triggers a Netlify Edge Functions Deno error on this machine.
4. Dark theme: when adding new UI, test both light and dark by toggling the theme button. New components should use CSS variables (`var(--ink)`, `var(--surface)`, etc.) so they adapt automatically.

## Tests
- Vitest in `src/tests/` (components, data, pages, styles). Run `npm test`.
- Page tests assert on specific class names — update them if you rename classes in a page.
