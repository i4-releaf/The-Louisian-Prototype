# The Louisian — Design Plan (ABS-CBN + Reporteri.net Inspired)

## Source Sites Analyzed

| Site | URL | Pattern Notes |
|------|-----|---------------|
| Reporteri.net | https://reporteri.net/ | Dark navy header, sticky masthead, gold accents, 3-col footer, hamburger mobile menu |
| ABS-CBN | https://www.abs-cbn.com/ | Breaking news ticker, hero story lead, section grids, video integration, red/white brand |

## Design Direction

**Brand:** Navy `#0F2342`, Gold `#FBBF24`, Paper `#FFFDF8`, Playfair Display + Montserrat

## Components to Build

### 1. Breaking News Ticker (ABS-CBN pattern)
- Thin bar at very top of page
- Scrolling marquee of latest headlines
- Gold text on navy background

### 2. Masthead/Header
- Solid navy background
- Crest + wordmark "THE LOUISIAN" live text
- Navigation: News · Feature · Sports · Sci-Tech · Editorial · Opinion · Cartoon · Multimedia · Issues
- Right side: "Current issue" button (gold), search icon
- Sticky on scroll
- Mobile: hamburger → slide-in panel

### 3. Homepage Layout (ABS-CBN pattern)
- **Hero story:** Large image, headline, dek, byline, date (left 60%)
- **Secondary leads:** 2 stories side by side (right 40%)
- **Section rails:** News, Feature, Sports, Sci-Tech — each with lead + 2 stories
- **Opinion rail:** Editorial + Column cards
- **Visual band:** Cartoon + Multimedia cards with play badges
- **Current issue card:** Cover, volume/issue, "Read the issue", "Download PDF"
- **Newsletter band:** "Get The Louisian in your inbox"

### 4. Footer (Reporteri.net pattern)
- Dark navy background
- 3 columns:
  - Col 1: Logo + mission + "About us" link
  - Col 2: Sections list (all 8 sections + Issues)
  - Col 3: Contact (email, Facebook, Instagram) + social icons
- Copyright + tagline at bottom

### 5. Section Pages
- Section kicker + Playfair headline
- Lead story with image
- Grid of story cards

### 6. Article Pages
- Section kicker + headline + dek
- Byline + date + reading time
- Hero image
- Body (68ch measure)
- Pull quotes with gold left rule
- Related stories at bottom

## Implementation Tasks

### Task 1: Breaking News Ticker
- Create `src/components/BreakingTicker.astro`
- Add to top of Layout above masthead
- Scrolling marquee of latest story headlines

### Task 2: Refine Masthead
- Ensure solid navy background (already done)
- Add gold accent for active section
- Add "Current issue" button styling

### Task 3: Homepage Redesign
- Rebuild `src/pages/index.astro` with ABS-CBN pattern
- Hero story + secondary leads
- Section rails
- Current issue card
- Newsletter band

### Task 4: Footer Redesign (already done, verify)
- 3-column layout
- Social icons
- Contact info

### Task 5: Section & Article Pages
- Verify section pages have proper section kicker
- Verify article pages have byline, date, reading time

### Task 6: Mobile Polish
- Verify hamburger menu works
- Verify all content stacks properly on mobile

## Skills to Apply
- `brand` — navy/gold/paper tokens, Playfair+Montserrat
- `design-taste-frontend` — anti-slop polish, one section per screen
- `emil-design-eng` — press states, focus rings, precise transitions
- `animate` — breaking ticker scroll, hover reveals
- `mobile-native` — 100vh fix, input zoom prevention, tap targets
