# The Louisian — Project Roadmap

**Project:** The Louisian student publication website  
**Repo:** C:\School\The Louisian\site  
**Type:** Existing codebase (Astro static site)  
**Status:** Active development  
**Branch:** main (up to date with origin/main)

## Project Summary

The Louisian is a student publication website for Saint Louis University BEdS – Senior High Department (Baguio, Philippines). It is a static, Markdown-driven editorial site built with Astro, deployed to GitHub Pages, with no database, no user accounts, and no backend runtime.

## Tech Stack

- **Framework:** Astro (`.astro` components in `src/components/`, pages in `src/pages/`)
- **Language:** TypeScript (`interface Props` on all components)
- **Styling:** Scoped `<style>` CSS, design tokens in `src/styles/global.css`
- **Build:** `npm run build` (Astro static output)
- **Test:** `npm test` (vitest)
- **Deploy:** GitHub Pages via GitHub Actions (`.github/workflows/deploy.yml`)
- **Preview:** `npm run build` then serve `dist/` statically (do NOT use `npm run preview` or `npm run dev` on this machine)

## Key Directories

| Directory | Purpose |
|-----------|---------|
| `src/components/` | Reusable Astro components (Layout, Masthead, Footer, StoryCard, Photo, IssueBand, VideoSection, BreakingTicker, ThemeToggle) |
| `src/pages/` | Route pages (index, about, contact, editorial-board, issue, search, 404, article/[slug], section/[slug]) |
| `src/content/` | Astro content collections (articles, authors, issues, pages, tags) — currently empty |
| `src/data/` | Hardcoded placeholder data (stories, sections, videos) |
| `src/styles/` | Design tokens and component styles (global.css) |
| `src/tests/` | Vitest tests mirroring components/data/pages/styles |
| `public/` | Static assets (images, brand, issues, favicon.svg, global.css) |
| `scripts/` | Legacy Node static generator (generate-site.js, content-data.js) |

## Current Phase: Foundation

### Completed
- Newspaper front page homepage with flag masthead and desk cards
- Dark theme toggle in masthead (localStorage + system preference)
- Sticky engagement rail on article pages (reading progress, share, related stories, newsletter)
- GitHub Pages deploy workflow (`.github/workflows/deploy.yml`)
- Base path `/The-Louisian-Prototype/` configured in `astro.config.mjs`
- All 135 vitest tests passing across 19 test files
- Build completes successfully

### Next Phases
1. **Content Population** — Populate `src/content/` collections with real Markdown content from placeholder stories
2. **Missing Pages** — Add `/authors/[slug]/`, `/tags/[tag]/`, `/issues/vol-[n]-issue-[n]/`, `/search/` pages per SPEC sitemap
3. **Search Integration** — Integrate Pagefind for full-text search
4. **Contact Form** — Wire up Netlify Forms or alternative (Formspree/Getform) for contact page
5. **OG Images** — Auto-generated branded social cards

## Build & Test Commands

- Build: `npm run build`
- Test: `npm test`
- Preview: `npm run build` then serve `dist/` statically

## Safety Constraints

- `npm run dev` triggers Netlify Edge Functions Deno error — DO NOT use
- `npm run preview` not supported by @astrojs/netlify adapter — DO NOT use
- `gh` CLI not installed — use GitHub web UI or git commands for PR operations
- Check both desktop (1440x900) and mobile (390x844) viewports after visual changes
- Check existing CSS variables before writing new styles

## Acceptance Criteria

- `npm run build` completes without errors
- `npm test` passes all tests
- Dark theme toggle persists via localStorage and respects system preference
- All internal links resolve correctly under `/The-Louisian-Prototype/` base path
- Site deploys successfully to GitHub Pages
