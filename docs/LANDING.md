# Landing / marketing page (`/`)

> **Adapter instance (`outdoors` / UAE Trail).** On **`template`** deploy, `/` is a thin neutral marketing shell — see `NEUTRAL_PLATFORM_STANDALONE_PRODUCT.md` §1 · `landing-marketing.mdc`.

Companion to [`NAVIGATION.md`](./NAVIGATION.md) and [`NORTHSTAR.md`](./NORTHSTAR.md). Defines **who sees Home**, **what it must do**, and **what must not appear here** for the **UAE Trail** vertical.

## Voice (north star)

Lead with **togetherness and crew**, not architecture:

- **Promise:** Find your people; get outside; go together  
- **Audience:** Residents, expats, tourists, visitors in UAE & GCC  
- **Activities:** Hikes, camps, runs, jogs, group outings — examples, not limits  
- **Mechanisms** (map, hosts, join requests) support the story — they are not the headline  

See [`NORTHSTAR.md`](./NORTHSTAR.md) for full product concept and copy anti-patterns.

## Audience (non-negotiable)

| User | Route `/` |
|------|-----------|
| **Signed out** (guest) | Renders marketing page |
| **Signed in** (any role) | **Immediate redirect** to `/home` — never sees marketing |
| **Signed in + preview** | `/?marketing=1` — guest marketing (dev/QA; does not sign you out) |

Enforced in `src/landing/LandingPage.tsx` (`Navigate` when `user` is set unless `marketing=1`). Post-auth default is `/home` (`defaultRouteByRole`).

**Marketing `/` is not the product home.** Signed-in members live on **Home** (`/home`); Explore (`/discover`) is discovery.

## Goal

Convert anonymous visitors in one visit:

1. **Primary:** Try it now (`HOME_PATH`) — product Home
2. **Secondary:** Explore on Map (`EXPLORE_MAP_PATH`) — live Discover map

Do **not** use Home to onboard signed-in users or document the full app.

## What belongs here (guest signup funnel)

Homepage v2 (`src/components/home/marketing/sections/*`, `src/content/homeMarketing.ts`):

| Section | Component | Job |
|---------|-----------|-----|
| Hero carousel | `HomeHeroSection` | Promise, CTAs; **static** photo carousel (no live outing cards) |
| Discover sneak peek | `LandingDiscoverPeekBlock` → `HomeDiscoverPeekSection` (`surface="marketing"`) | Places · Activities · Community — **same tabs, data, and cards as `/home`**; guest title/subtitle from `HOME_DISCOVER_PEEK`; marketing card chrome (`marketingDiscoverPeek.ts`) |
| How it works | `HomeHowItWorksSection` | Only place for ordered steps |
| Reviews + FAQ | `HomeReviewsFaqSection` | Social proof + objections |

**Scroll order** (must match `src/landing/LandingPage.tsx`):

1. Hero carousel  
2. Discover sneak peek  
3. How it works  
4. Reviews + FAQ  

**Legacy:** `HomeActivitiesSection` remains available for curated emirate rails (`HomeActivitiesBlock`) but is **not** mounted on guest `/` — live outings surface in the peek **Activities** tab (`GET /catalog?lens=occurrence` + featured rail).

## What does **not** belong here

Put these on **`/discover`** or in-app flows — not on Home unless explicitly requested:

- Demand / “find a group” posting mechanics  
- Become-a-host / agency / shop signup flows  
- friends, social groups, DMs, Trail Points  
- Full map filters, venues panel, shops panel  
- Operator desk, check-in, waitlist detail  
- Profile hub IA  

Home may **mention** host-approved joins and the map — that is the acquisition story. It must not **teach** the full two-sided marketplace.

## Copy source of truth

| What | Where |
|------|--------|
| Marketing strings | `src/content/homeMarketing.ts` |
| Sneak peek (Places · Activities · Community) | `LandingDiscoverPeekBlock` → `useViewerGeoScope` + `useHomeDiscoverPeek` (`ViewerGeoProvider` on `Layout`; device/session anchor, map prefs, default center — **not** profile country) |
| Featured activity ids (peek Activities tab) | `GET /catalog?lens=occurrence&featured=1` via `useHomeDiscoverPeek` |
| Legacy activity rail helper | `useHomeLandingActivities` (types in `src/content/homeLanding.ts`) |
| Review carousel | `GET /reviews/marketing-highlights` via `useHomeMarketingReviews` (hidden when empty) |
| Canonical CTA labels | `src/content/productNorthStar.ts` (`PRODUCT_EXPLORE_CTA`, `PRODUCT_JOIN_CTA`) |
| Full FAQ corpus + JSON-LD | `src/content/platformFaqs.ts` |
| Page shell | `src/landing/LandingPage.tsx` |
| Guest layout chrome | `src/components/layout/Layout.tsx` (minimal shell on `/`; no bottom nav / compose rail) |
| Product chrome (other routes) | `src/components/layout/ProductShell.tsx` (lazy) |
| Section UI | `src/components/home/marketing/**` |
| Hero image paths | `src/config/marketingHeroImages.ts`, `public/landing/hero/*` |
| Hero slides | `src/utils/buildHeroSlides.ts` |

## Performance (guest `/`)

- **Route / bundle:** `Home` and heavy sections (`LandingDiscoverPeekBlock`, how-it-works, reviews/FAQ, site footer) load via `React.lazy` + `Suspense`; peek tab queries run when that tab is selected inside the deferred block.
- **Layout:** Guest `/` skips `ProductShell` (map nav, compose rail, API banner on marketing path) so first paint is hero + header only.
- **Hero images:** Art-directed `<picture>` at 768px; tiny LQIP optional per slide; first slide uses `landing/hero/hero-summit-hiker-*` (OG JPEG/WebP at repo root kept for meta). Neighbor slides prefetch after LCP; carousel crossfade uses `--hero-crossfade-*` in `home-tokens.css`.
- **Fonts:** Self-hosted Plus Jakarta (`src/styles/fonts.css`) — no Google Fonts CDN.
- **Dev:** Service worker is unregistered on localhost; production PWA uses `public/sw.js` (localhost fetch passthrough).
- **Assets:** `npm run heroes:optimize` / `heroes:lqip` after banner imports (`scripts/dev/optimize-hero-images.mjs`, `scripts/dev/generate-hero-lqips.mjs`).

## Hero (v2 — current)

**Order:** (desktop) eyebrow → H1 → subheader → detail → **Try it now** + **Explore on Map**. Mobile: H1 → subheader → CTAs + chips (no eyebrow, no detail). Background carousel uses **curated static images** only; live outings are in the **discover sneak peek** below (not in the hero).

| Element | Copy source |
|---------|-------------|
| H1 | `HOME_HERO.headline` |
| Subheader | `HOME_HERO.subheaderLead` + `subheaderClosing` (second line: Go together.) |
| Detail (desktop) | `HOME_HERO.detail` |
| Primary CTA | Try it now → `/home` |
| Secondary CTA | Explore on Map → `/discover` |
| Header | Log in · Join free (`HOME_HEADER_NAV`) |

Guest `/` UI lives under `src/components/home/marketing/**` only (v1 launch components removed).

## Responsive notes (v2)

- Hero overlaps header via negative margin; carousel min-height from `--hero-height-mobile` / desktop cap in tokens.
- **Discover sneak peek:** tabbed Places · Activities · Community; horizontal carousels on narrow viewports (`HomeDiscoverPeekSection`).
- **Reviews:** horizontal snap carousel on mobile.
- Signed-in users never see this page — no mobile bottom nav conflict for guests on `/` beyond global Layout.

## Before changing Home

1. Confirm change is for **guests only**  
2. Ask: does this belong on signup funnel or on `/discover`?  
3. Update this doc + `NAVIGATION.md` § Home if section order or jobs change  
4. Avoid duplicate messages across hero proof chips and FAQ

## Related docs

- [`NORTHSTAR.md`](./NORTHSTAR.md) — product concept, voice, surface jobs  
- [`NAVIGATION.md`](./NAVIGATION.md) — three surfaces, auth redirects  
- [`ARCHITECTURE.md`](./ARCHITECTURE.md) — signed-in default landing is `/discover`  
- `src/explore/exploreCopy.ts` — map copy (not Home copy)  
