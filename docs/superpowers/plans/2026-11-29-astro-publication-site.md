# The Louisian — Astro Publication Site Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build an Astro static site that mirrors the Manus-built React/Vite prototype (`site/louisian-source-bundle/`) — same editorial homepage, section archives, article pages, board/issue/about/contact/search/404 pages, same navy/gold/paper brand system, same Playfair+Montserrat typography, same responsive layouts — using Astro components, content data, and file-based routing.

**Architecture:** Single-page data source (`src/data/stories.ts`) mirroring the Manus `items` array; Astro components in `src/components/`; file-based pages in `src/pages/`; shared design tokens in `src/styles/global.css`; static build via existing `astro.config.mjs` (Netlify adapter, trailing slash always).

**Tech Stack:** Astro (static output), TypeScript, plain CSS (scoped component styles + global tokens), no client-side router.

**Spec:** This plan implements the Manus prototype pattern in Astro, per `SPEC.md` brand/design tokens and AGENTS.md project rules. The Manus site at `site/louisian-source-bundle/src/App.tsx` is the reference implementation.

## Global Constraints

- Colors: Navy `#0F2342`, Paper `#FFFDF8`, Gold `#FBBF24` / `#F59E0B`, Dark Gold `#8A6D1F`, Light Blue `#BFDBFE` (from `global.css` and AGENTS.md)
- Fonts: Playfair Display (headlines), Montserrat (UI/body) (from AGENTS.md and `global.css`)
- No carousels, no autoplay, no popups, no gold body text on paper, no excessive rounded cards (Manus README/TODO)
- Max content width 1200px–1280px; article measure 68ch (SPEC.md + existing `global.css`)
- `color-scheme: light`; skip link first focusable element; semantic HTML, labelled controls, visible focus (Manus TODO + SPEC.md)
- Placeholder content clearly marked; no fabricated names/titles/photos (Manus README/TODO)
- Responsive: desktop grid → single column mobile; hamburger nav panel (Manus pattern)
- `trailingSlash: "always"`; Netlify adapter (existing `astro.config.mjs`)

## Review Focus

- Images missing or broken — graceful fallback to CSS placeholder block, no broken `img` tags
- Mobile tap targets — minimum 44px touch targets, no hover-only interactions on mobile
- Input zoom on iOS — font-size ≥ 16px on form inputs to prevent zoom
- 100vh viewport units on mobile — use `dvh` or JS fallback so content isn't hidden under address bar
- Long slugs or long headlines — must not break card grids or wrap into overflow
- Zero stories in a section — styled empty state, not broken grid
- `prefers-reduced-motion` — all transitions disabled
- Keyboard focus visibility — focus rings never hidden, never removed via CSS

---

### Task 1: Set up Astro project structure and data layer

**Files:**
- Create: `site/src/data/stories.ts`
- Create: `site/src/data/sections.ts`
- Modify: `site/package.json` (add Astro dependencies if needed; verify existing scripts)
- Modify: `site/astro.config.mjs` (verify output static, trailingSlash, Netlify adapter)

**Interfaces:**
- Consumes: None (new files)
- Produces: `Story` type `{ title, section, date, slug, dek, image?, body? }`; `sections` array of 8 section names; story data matching Manus `items` array (9 placeholder stories across News, Features, Sports, Sci-Tech, Editorial, Opinion, Cartoon, Multimedia)

- [ ] **Step 1: Write `src/data/sections.ts`** with the 8 sections and slug helper

```ts
export const sections = ['News', 'Features', 'Sports', 'Sci-Tech', 'Editorial', 'Opinion', 'Cartoon', 'Multimedia'];
export const sectionSlug = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, '-');
```

- [ ] **Step 2: Write `src/data/stories.ts`** mirroring Manus `items` array — 9 stories, all clearly marked as placeholders

- [ ] **Step 3: Verify `astro.config.mjs`** has `output: 'static'`, `trailingSlash: 'always'`, Netlify adapter

- [ ] **Step 4: Run `npx astro check`** to verify TypeScript and Astro config are valid

- [ ] **Step 5: Commit** data layer

---

### Task 2: Build shared design tokens and global CSS

**Files:**
- Modify: `site/src/styles/global.css` — extend existing tokens with Manus-specific layout utilities (eyebrow, story-link-row, cover-frame, front-mast, etc.)

**Interfaces:**
- Consumes: Existing `--navy`, `--paper`, `--gold`, `--darkgold`, `--blue`, `--ink`, `--muted` tokens
- Produces: Component-agnostic utility classes for editorial layouts (`.wrap`, `.eyebrow`, `.story-status`, `.button--navy`, `.button--paper`, `.cover-frame`, `.front-mast`, etc.)

- [ ] **Step 1: Audit existing `global.css`** tokens against Manus `styles.css` values (confirm hex match)

- [ ] **Step 2: Add Manus layout utilities** to `global.css` — `.wrap`, `.eyebrow`, `.story-status`, button variants, `.cover-frame`, `.front-mast`, `.front-stage`, `.archive-title-row`, responsive grid helpers

- [ ] **Step 3: Add `prefers-reduced-motion` rule** disabling all transitions (already partially present; extend to cover all motion)

- [ ] **Step 4: Run `npx astro check`** and visually inspect token consistency at `localhost:4321` (desktop + mobile per AGENTS.md rule 2)

- [ ] **Step 5: Commit** CSS changes

---

### Task 3: Build shared components (Masthead, Footer, StoryCard, Photo, IssueBand)

**Files:**
- Create: `site/src/components/Masthead.astro`
- Create: `site/src/components/Footer.astro`
- Create: `site/src/components/StoryCard.astro`
- Create: `site/src/components/Photo.astro`
- Create: `site/src/components/IssueBand.astro`
- Create: `site/src/components/Layout.astro` (shared page shell with header + footer + skip link)

**Interfaces:**
- Consumes: `stories.ts` data, `sections.ts`, global CSS tokens
- Produces: Astro components with `interface Props` (per AGENTS.md rule 1), scoped `<style>`, minimal vanilla JS for mobile menu + search toggle

- [ ] **Step 1: Write `Layout.astro`** — `<html lang="en-PH">`, skip link, `<header>`, `<main id="main">`, `<footer>`, canonical + OG tags slot

- [ ] **Step 2: Write `Masthead.astro`** — brand lockup (crest placeholder slot + live-text wordmark "THE LOUISIAN"), topline, nav links, issue link, search toggle, mobile hamburger menu; `interface Props` for active section

- [ ] **Step 3: Write `Footer.astro`** — publication name, explore links, section links, copyright; responsive grid

- [ ] **Step 4: Write `StoryCard.astro`** — reusable story link with optional photo, section eyebrow, title, dek, date; `interface Props` for story data + variant (compact/standard/lead)

- [ ] **Step 5: Write `Photo.astro`** — optional image with illustrative note overlay; `aria-label`, graceful null when no image

- [ ] **Step 6: Write `IssueBand.astro`** — homepage current-issue band with cover frame, title, CTA button

- [ ] **Step 7: Run `npx astro check`** and inspect components at `localhost:4321` desktop + mobile

- [ ] **Step 8: Commit** components

---

### Task 4: Build homepage (`/`)

**Files:**
- Create: `site/src/pages/index.astro`

**Interfaces:**
- Consumes: `stories.ts`, `sections.ts`, Layout, Masthead, Footer, StoryCard, Photo, IssueBand
- Produces: Homepage with front-mast (eyebrow + headline + note + edition mark), front-stage (lead story + secondary rail), dispatch section ("In brief"), issue band, section index ("Find your section")

- [ ] **Step 1: Write `index.astro`** front-mast section with eyebrow, h1, note, edition mark

- [ ] **Step 2: Write front-stage** — lead story (index 0) with large photo + two secondary leads (index 1–2) as rail

- [ ] **Step 3: Write dispatch section** — remaining stories as "In brief" list with numbered story links

- [ ] **Step 4: Write issue band** and section index grid

- [ ] **Step 5: Add mobile responsive overrides** (single column, stacked) via `global.css` media queries

- [ ] **Step 6: Run `npx astro check`** and inspect at `localhost:4321` desktop (`1440x900`) + mobile (`390x844`) per AGENTS.md rule 2

- [ ] **Step 7: Commit** homepage

---

### Task 5: Build section archive pages (`/section/[slug]/`)

**Files:**
- Create: `site/src/pages/section/[slug].astro`

**Interfaces:**
- Consumes: `stories.ts`, `sections.ts`, Layout, Masthead, Footer, StoryCard, Photo
- Produces: Section page with archive kicker ("DESK 01"), archive title row (h1 + description), archive-feature (lead story + photo), archive-lower (remaining stories as numbered story links), empty state when no stories

- [ ] **Step 1: Write dynamic route `[slug].astro`** — fetch stories filtered by section, 404 if section not found

- [ ] **Step 2: Write archive-feature** — lead story with eyebrow, h2, dek, date, optional photo

- [ ] **Step 3: Write archive-lower** — remaining stories as `StoryLink` rows with numbers

- [ ] **Step 4: Add empty state** — "This desk is open for its first approved story" when no stories in section

- [ ] **Step 5: Run `npx astro check`** and inspect at `localhost:4321` desktop + mobile

- [ ] **Step 6: Commit** section pages

---

### Task 6: Build article detail page (`/article/[slug]/`)

**Files:**
- Create: `site/src/pages/article/[slug].astro`

**Interfaces:**
- Consumes: `stories.ts`, Layout, Masthead, Footer, Photo
- Produces: Article page with eyebrow + date, h1 headline, dek, placeholder disclaimer, optional figure image + caption, article body with drop cap first paragraph, section breaks, return link to section

- [ ] **Step 1: Write dynamic route `[slug].astro`** — find story by slug, 404 if not found

- [ ] **Step 2: Write article header** — eyebrow (section + "SAMPLE STORY"), date, h1, dek, placeholder disclaimer

- [ ] **Step 3: Write article body** — drop-cap first paragraph, sample paragraphs, h2 section break, return link

- [ ] **Step 4: Add optional figure** — image with figcaption when `image` present

- [ ] **Step 5: Run `npx astro check`** and inspect at `localhost:4321` desktop + mobile

- [ ] **Step 6: Commit** article pages

---

### Task 7: Build editorial board, issue, about, contact, search, 404 pages

**Files:**
- Create: `site/src/pages/editorial-board.astro`
- Create: `site/src/pages/issue.astro`
- Create: `site/src/pages/about.astro`
- Create: `site/src/pages/contact.astro`
- Create: `site/src/pages/search.astro`
- Create: `site/src/pages/404.astro`

**Interfaces:**
- Consumes: Layout, Masthead, Footer, board data (placeholder), issue data (placeholder)
- Produces: All static pages matching Manus components (EditorialBoard, IssuePage, About, Contact, SearchPage, NotFound)

- [ ] **Step 1: Write `editorial-board.astro`** — navy brand moment, gold double frame, halftone texture, "official list pending" note, no fabricated names

- [ ] **Step 2: Write `issue.astro`** — current issue page, cover frame, placeholder cover, issue details, CTA

- [ ] **Step 3: Write `about.astro`** — publication mission, placeholder note, link to editorial board

- [ ] **Step 4: Write `contact.astro`** — contact form (name, email, message), notice that form is not connected, no false success claim

- [ ] **Step 5: Write `search.astro`** — search input, filter stories by title/section/dek, results list, empty state

- [ ] **Step 6: Write `404.astro`** — "This page missed the edition" with return-to-home button

- [ ] **Step 7: Run `npx astro check`** and inspect all pages at `localhost:4321` desktop + mobile

- [ ] **Step 8: Commit** static pages

---

### Task 8: Apply motion, polish, and mobile-native fixes

**Files:**
- Modify: `site/src/styles/global.css` — motion, focus states, mobile fixes
- Modify: component `.astro` files — `animate` skill motion, `emil-design-eng` polish, `mobile-native` fixes

**Interfaces:**
- Consumes: All components and pages
- Produces: Hover/underline reveals, focus rings, `prefers-reduced-motion` respect, mobile tap targets ≥44px, input font-size ≥16px, `dvh` viewport handling, sticky header shrink on scroll

- [ ] **Step 1: Apply `animate` skill** — hover lifts, underline reveals, menu slide, lightbox fade (if any), 150–250ms ease-out transitions; respect `prefers-reduced-motion`

- [ ] **Step 2: Apply `emil-design-eng` skill** — press and hover states, focus-visible rings, clip-path techniques where used, drag details none (no drag interactions in v1)

- [ ] **Step 3: Apply `mobile-native` skill** — sticky hover state fixes, 100vh → `dvh`, input font-size ≥16px to prevent iOS zoom, tap highlight, pull-to-refresh not hijacking scroll, content under notch/safe area

- [ ] **Step 4: Run `npx astro check`** and full-site inspection at `localhost:4321` desktop + mobile

- [ ] **Step 5: Commit** motion and polish

---

### Task 9: Build and verify production output

**Files:**
- Modify: `site/package.json` — ensure `build` script runs `astro build`
- Create: `site/dist/` (build output, gitignored)

**Interfaces:**
- Consumes: All source files
- Produces: Static HTML in `dist/`, deployable to Netlify

- [ ] **Step 1: Run `npm run build`** (or `npx astro build`) and verify exit code 0

- [ ] **Step 2: Run `npx astro preview`** and inspect production build at `localhost:4321`

- [ ] **Step 3: Verify** all routes render: `/`, `/section/news/`, `/article/campus-in-conversation/`, `/editorial-board/`, `/issue/`, `/about/`, `/contact/`, `/search/`, `/404/`

- [ ] **Step 4: Verify** Lighthouse mobile performance ≥90, accessibility ≥95 (per SPEC.md success metrics)

- [ ] **Step 5: Commit** build configuration (not dist/)

---

## Self-Review

1. **Spec coverage:** The SPEC.md requires 8 sections, homepage lead + rails, article pages with byline/date/reading time, issue archive with HeyZine, author archives, tag archives, RSS, search, contact form, About, Board, 404. This plan covers the Manus-prototype subset (homepage, sections, articles, board, issue, about, contact, search, 404) with centralized placeholder data. HeyZine embed, author/tag archives, RSS, and full content collections are Phase 2 per SPEC.md and not in this plan's scope.

2. **Step scan:** Every step produces exactly one checkable deliverable (file created/modified, command run, inspection done). No step carries "TBD" or "handle edge cases."

3. **Type consistency:** `Story` type defined in `stories.ts`; `sectionSlug` helper shared between `sections.ts` and pages; all components use `interface Props`.

4. **Review Focus:** Each focus item maps to a task: images (Task 3 Photo component, Task 6 article), mobile tap targets (Task 8), input zoom (Task 8), 100vh (Task 8), long slugs (Task 5/6 CSS), zero stories (Task 5 empty state), reduced motion (Task 2 + Task 8), focus visibility (Task 8).

5. **Proportion:** Plan is ~2x the SPEC.md excerpt relevant to v1; appropriate for a full site rebuild. No code bodies written in plan — signatures and structure only.

---

**Plan complete and saved to `docs/superpowers/plans/2026-11-29-astro-publication-site.md`.**

Please review the plan. Does it capture what you want?

**Execution approach:** I recommend **Native** (I implement every task myself in this session), because the tasks are tightly coupled through shared interfaces (Story type, sectionSlug, global CSS tokens) and there are 9 discrete tasks — subagent-driven would cost a fresh context per task with little benefit. Cheapest and fastest; one reviewer checks the whole branch at the end.

Which execution approach should we use?
