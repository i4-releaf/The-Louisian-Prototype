# SDD ledger — plan: docs/superpowers/plans/2026-11-29-astro-publication-site.md

Pre-flight: tasks share interfaces via stories.ts (Story type), sections.ts (sectionSlug), and global.css tokens. No conflicts found — each task consumes what earlier tasks produce through these shared contracts.

## Tasks

### Task 1: Set up Astro project structure and data layer
- Status: complete — Commit `448655d`

### Task 2: Build shared design tokens and global CSS
- Status: complete — Commit `f7149b8`

### Task 3: Build shared components
- Status: complete — Commit `c9b4818`

### Task 4: Build homepage (`/`)
- Status: complete — Commit `9e4e997`

### Task 5: Build section archive pages (`/section/[slug]/`)
- Status: complete — Commit `e004a6b`

### Task 6: Build article detail page (`/article/[slug]/`)
- Status: complete — Commit `7ddd7fd`

### Task 7: Build editorial board, issue, about, contact, search, 404 pages
- Status: complete — Commit `0f60f9e`

### Task 8: Apply motion, polish, and mobile-native fixes
- Status: complete — Commit `20f5c5c`
- Mobile-native baseline: tap-highlight removal, touch-action, input font-size 16px, hover gating, user-select on buttons
- Animate: custom ease-out/ease-in-out curves, 150-250ms durations, prefers-reduced-motion
- Emil-design-eng: press scale(0.97), exact property transitions, custom cubic-bezier

### Task 9: Build and verify production output
- Status: in progress
- Files: Modify package.json build script; run `astro build`; verify all routes; Lighthouse metrics

## Rulings
- Task 1: Ruling: `astro check` cannot run because the `astro` npm package is not installed (only `@astrojs/check` exists in node_modules). `astro.config.mjs` imports from `astro/config` which will fail at build time. This is a pre-existing project condition, not introduced by this plan. Using `vitest` + `tsc` for verification instead. Cost if wrong: build may fail when `astro` package is added later.

## Deferred minors
(none yet)
