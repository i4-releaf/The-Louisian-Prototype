# The Louisian — Website Design Plan

## Sources Analyzed

| Site | URL | What Works |
|------|-----|-----------|
| Reporteri.net | https://reporteri.net/ | Dark navy header, sticky masthead, gold accents, 3-column footer, hamburger mobile menu |
| ABS-CBN | https://www.abs-cbn.com/ | Breaking news ticker at top, hero story lead, section grids, clean typography hierarchy |

## Brand Tokens (Strict — do not deviate)

| Token | Hex | Use |
|-------|-----|-----|
| `--navy` | `#0F2342` | Masthead, footer, structure |
| `--paper` | `#FFFDF8` | Page/reading background |
| `--gold` | `#FBBF24` | Rules, borders, accents **on navy only** |
| `--darkgold` | `#8A6D1F` | Links and accents **on paper** |
| `--blue` | `#BFDBFE` | Secondary text on navy |

**Fonts:**
- Headlines: `'Playfair Display', serif`
- UI/nav/body: `'Montserrat', sans-serif`

## Design Principles

1. **No carousel, no autoplay, no popups** — one strong idea per screen
2. **Paper first** — long-form reading on warm white surface with dark ink
3. **Navy is structure, gold is punctuation** — gold under 10% of surface
4. **Photography leads** — cards and article headers give images room
5. **Brand moments reserved** — double frame, halftone, crest only on masthead, board page, issue covers, social cards

## Page Structure

### Masthead (all pages)
- Solid navy background
- Crest placeholder + live-text wordmark "THE LOUISIAN"
- Nav: News · Feature · Sports · Sci-Tech · Opinion · Cartoon · Multimedia · Issues
- Right: "Current issue" button, search icon
- Sticky on scroll
- Mobile: hamburger → slide-in panel

### Breaking Ticker (top of every page)
- Scrolling marquee of latest headlines
- Gold text on navy
- Respects `prefers-reduced-motion`

### Homepage
1. Hero package — lead story (large image) + 2 secondary leads
2. Section rails — News, Feature, Sports, Sci-Tech (lead + 2 cards each)
3. Current issue card — cover + "Read the issue" + "Download PDF"
4. Newsletter band — never a popup
5. Section index — all 8 sections numbered

### Section Pages
- Section kicker + Playfair headline
- Lead story with image
- Grid of story cards

### Article Pages
- Section kicker + headline + dek
- Byline + date + reading time
- Hero image
- Body (68ch measure)
- Pull quotes with gold left rule
- Related stories at bottom

### Editorial Board (brand moment)
- Navy background
- Gold double frame
- Halftone texture
- No fabricated names — "official list pending"

### Issue Page
- Cover with gold double frame
- Volume/issue/S.Y.
- "Read on HeyZie" + "Download PDF" buttons

## Tech Stack

- **Astro** static site (existing `astro.config.mjs` with Netlify adapter)
- **TypeScript** (`interface Props` on all components)
- **Scoped `<style>` CSS**
- **Minimal vanilla JS**
- **vitest** for component tests

## Files to Create/Modify

```
src/components/BreakingTicker.astro      — scrolling headlines bar
src/components/Masthead.astro            — already exists, refine
src/components/Footer.astro              — already exists, refine
src/pages/index.astro                    — homepage redesign
src/pages/section/[slug].astro           — section archive
src/pages/article/[slug].astro           — article detail
src/pages/editorial-board.astro          — board page
src/pages/issue.astro                    — issue page
src/styles/global.css                    — design tokens
```

## Implementation Order

1. **Plan approved** ← you are here
2. Create `BreakingTicker.astro` + test
3. Refine `Masthead.astro` (solid navy, wordmark, sticky)
4. Refine `Footer.astro` (3-col dark navy)
5. Redesign `index.astro` (hero + rails)
6. Verify `section/[slug].astro` and `article/[slug].astro`
7. Verify `editorial-board.astro` and `issue.astro`
8. Build + verify production output
9. Push to GitHub (Netlify auto-deploys)

## Content

Content lives in `src/data/stories.ts`. Each story:
```ts
{
  title: string,
  section: 'News' | 'Feature' | 'Sports' | 'Sci-Tech' | 'Editorial' | 'Opinion' | 'Cartoon' | 'Multimedia',
  date: string,
  slug: string,
  dek: string,
  image?: string,
}
```

No CMS for now — EIC adds stories to `stories.ts`, commits, pushes; Netlify rebuilds.

---

**Next step:** Confirm this plan looks right, then I'll implement task by task with tests.