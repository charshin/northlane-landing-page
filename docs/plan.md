# Plan: solana.com homepage recreation

## Context

[requirements.md](requirements.md) asks for a responsive, frontend-only recreation of the solana.com homepage for educational use, built with Next.js, Tailwind CSS and shadcn/Base UI. The repo is empty apart from `docs/`.

Decisions made:

- **Assets:** neutral stand-ins. Original wordmark, fictional partner names, open fonts, self-made gradients.
- **Scope:** every homepage section, simplified.

### Where the facts come from

| Source | Used for |
|---|---|
| [solana-foundation/solana-com at `248ae21`](https://github.com/solana-foundation/solana-com/tree/248ae2165b1c3999f962915fa162bee1627abcc5) (18 Dec 2026) | Structure, breakpoints, colours, file sizes |
| Docs bundled in the `next@16.5.3` npm package | Static shell decisions |

**Gap:** solana.com served a bot checkpoint (HTTP 429) to a scripted request, so layout details came from source code. They have since been checked against full-page screenshots at 375, 768 and 1440 px (`docs/reference/`, not in git). The live page's performance has not been measured.

---

## 1. Review of solana.com

### What makes the original heavy

| Finding in the source | Why it matters |
|---|---|
| `home.tsx` starts with `"use client"` | Every section is hydrated, including purely static ones |
| 3 WebGL scenes (hero, performance, community) | Shared runtime is 157 KB raw / 39 KB gzipped, plus 21–34 KB of scene JSON each |
| All 3 scene placeholders use `priority` and `sizes="150vw"` | Two of the three are below the fold, so their preloads compete with the hero |
| Earth animation moves SVG dots in `requestAnimationFrame` | Calls `getPointAtLength` and rewrites a `drop-shadow` filter per dot, per frame |
| Get Started dialog, live counters and earth use `ssr: false` | Missing from the prerendered HTML |
| News terminal loads its rows in the browser | Rows appear only after JS and a request |
| Homepage image folder: 25 files, 1.48 MB | Largest: two decorative streaks at 225 KB and 196 KB |

### Keep, simplify or omit

| Original | Decision | Replacement |
|---|---|---|
| WebGL backgrounds | **Simplify** | Layered CSS gradients, with one slow `transform` drift in the hero |
| Earth with moving dots | **Simplify** | Static inline SVG arcs with a CSS mask |
| Decorative streak images | **Simplify** | CSS gradients |
| Terminal "curtain" animations and paging | **Simplify** | Static list with a category filter |
| 3 carousels | **Simplify** | One shared CSS scroll-snap carousel |
| Mega-menu (468-line config) | **Simplify** | 4 dropdowns with 3–4 links each, plus one plain link |
| Mobile drill-down menu | **Simplify** | One sheet with an accordion |
| Live transaction counters | **Simplify** | Fixed sample numbers, labelled as sample data |
| Videos | **Simplify** | Poster cards with a play icon, no player or YouTube embed |
| Random hero banner | **Simplify** | One fixed banner |
| Get Started dialog | **Keep** | Base UI dialog with 3 tabs |
| High-resolution photos | **Simplify** | Self-made artwork, with smaller files served to tablet and mobile |
| i18n, RTL, theme toggle | **Omit** | English, dark only |
| AI search and chat, podcast player, cookie banner, analytics, newsletter | **Omit** | None |
| Footer mouse effect, metric source footnotes, campaign hero | **Omit** | None |

### Licensing

| Item | Status | What we do |
|---|---|---|
| Source code | GPL-3.0 | Study it for structure; write our own components and class lists |
| ABC Diatype fonts | Commercial | Geist Sans and Geist Mono (OFL) |
| Solana and partner logos | Trademarks | Placeholder name **Northlane** and fictional partners, set as text |
| Marketing copy | Theirs | Rewrite in our own words, similar length so the layout holds |

The footer carries a notice: "Unofficial educational demo. Not affiliated with Solana."

---

## 2. Layout and components

### Page order

| # | Section | Desktop (≥1280) | Tablet (≥768) | Mobile | Type |
|---|---|---|---|---|---|
| 1 | Header | Sticky, 56 px, dropdowns | Menu button | Menu button | Server + client mobile menu |
| 2 | Hero | Near full height, title left, promo card at bottom left | Same | Promo card full width | Server + client dialog |
| 3 | Logo strip | One row of 6 | One row | One row, scrolls sideways | Server |
| 4 | Events | Carousel, 456 px cards | 356 px cards | Full-width cards | Server cards in client carousel |
| 5 | Performance | Title left, 2 counters right, 4 stats below | Stacked | Stacked | Server |
| 6 | What's happening | 220 px category rail + rows | 3-column category grid above rows | Same, compact | Client filter |
| 7 | Institutions | 4 equal columns, 6 cards, last 2 cells empty | 2 columns | 1 column | Server |
| 8 | News | Carousel, wide banners (max 1360 px) | 700 px cards | Full width | Server cards in client carousel |
| 9 | Videos | Carousel, 800 px cards | 700 px | Full width | Server cards in client carousel |
| 10 | Community | 3-column link cards over the earth arcs | 2 columns | 1 column | Server |
| 11 | Footer | 6 link columns | 3 columns | 2 columns | Server |

### Project structure

```text
src/
├── app/
│   ├── layout.tsx            # fonts, metadata, Header, Footer, ensureStatic
│   ├── page.tsx              # composes sections only
│   └── globals.css           # Tailwind v4 @theme tokens, keyframes
├── components/
│   ├── ui/                   # shadcn (Base UI): button, dialog, tabs, sheet,
│   │                         #   accordion, navigation-menu
│   ├── layout/               # site-header, desktop-nav, mobile-nav*, site-footer
│   ├── sections/             # one file per section, server components
│   └── shared/               # container, section-heading, gradient-backdrop, wordmark,
│                             #   pill-link, partner-strip, stat-block, card-image, carousel*, carousel-item, get-started-dialog*, activity-filter*
├── content/                  # typed data: navigation, hero, events, stats, activity, ...
└── lib/utils.ts
```

`*` marks the only client components: 4 of our own, plus the `ui/` primitives. `desktop-nav` stays on the server because it only composes Base UI parts, which are client modules themselves.

### Rules

- **Sections take their data from `content/`,** so text changes never touch markup.
- **Client components stay at the leaves.** `Carousel` receives server-rendered cards as `children`. It owns only the previous/next buttons; swiping is native scroll-snap.
- **Placeholder links are in-page anchors (`<a href="#community">`),** not `<Link>` to routes that don't exist.

### Design tokens

| Token | Value |
|---|---|
| Background / text | `#000000` / `#FFFFFF` |
| Muted text | `#ABABBA` |
| Border | `#ECE4FD1F`, strong `#ECE4FD33` |
| Accents | lavender `#CA9FF5`, blue `#6693F7`, gold `#FFC526`, orange `#F48252`, green `#55E9AB`, lime `#CFF15E` |
| Divider gradient | `#D884F0` → `#44EBA6` |
| Content width | 1440 px, with 20 / 32 / 40 px side padding |
| Headings | Fluid `clamp()` sizes, light weight on the second line |

### Animation

CSS only, no animation library:

- Hover transitions, and Base UI open/close transitions.
- Hero gradient drift, `transform` only.
- Scroll reveal through `animation-timeline: view()`, inside `@supports` and `prefers-reduced-motion: no-preference`. Content is visible by default, so unsupported browsers lose only the effect. An ancestor with `overflow: hidden` breaks the effect (it becomes the tracked scroll container), so those sections use `overflow: clip`.

---

## 3. Static shell (from the Next.js 16.5 docs)

**Goal: the shell is the whole page.** Nothing here depends on the request, so there is nothing to stream.

```ts
// next.config.ts
const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true, // unset logs a warning in 16.5
  experimental: { inlineCss: true }, // measured below
}
```

```ts
// src/app/layout.tsx
export const ensureStatic = 'navigation'
```

| Decision | Reason |
|---|---|
| `ensureStatic = 'navigation'` | Fails `next dev` and `next build` if anyone adds uncached data, `cookies()`, `headers()` or `searchParams`, even inside `<Suspense>`. The static page becomes a checked rule. Requires `cacheComponents`. |
| No `<Suspense>` on the page | Suspense only helps async work, and we have none. The streaming guide warns React may show a fallback around static content on a large page, which would delay LCP. |
| No `'use cache'` | Imported data is already prerendered; the directive is for async work. |
| No `new Date()` or `Math.random()` in server components | Cache Components flags both. The original uses them for the copyright year, event filtering and banner choice; ours are constants. |
| No `ssr: false` | Dialog, carousel and filter triggers must be in the HTML. |
| Hero title in the shell, no hero image | The LCP element should be text that needs no extra image request. |
| `next/font` for Geist | Self-hosted and preloaded, with a size-adjusted fallback to limit layout shift. |
| `next/image` for card artwork, always with `sizes` | Tablets and phones download a smaller file (see below). Lazy by default; `priority` is deprecated since Next 16. |

### Smaller images on tablet and mobile

Event, news and video cards use self-made raster artwork through `next/image`. `sizes` tells the browser how wide each card is at each breakpoint, and the browser picks the smallest suitable file. Without it, the browser assumes `100vw` and can download far more than it needs.

| Card | `sizes` |
|---|---|
| Event | `(min-width: 1280px) 456px, (min-width: 768px) 356px, calc(100vw - 40px)` |
| News | `(min-width: 1440px) 907px, (min-width: 1280px) calc(66.7vw - 53px), (min-width: 768px) 700px, calc(100vw - 40px)` |
| Video | `(min-width: 1280px) 800px, (min-width: 768px) 700px, calc(100vw - 40px)` |

- **Example, news card at 1x density:** desktop (1440 px) gets the 1080 px file, because the image fills two thirds of the card. Tablet (768 px) gets the 750 px file, and a 375 px phone the 384 px file.
- **Pixel density counts too:** a 375 px phone at 3x needs 1005 pixels, so it gets the 1080 px file, the same as desktop at 1x.
- **`sizes` lives in `card-image`** as one named preset per card type, so no card can be added without it.
- **Different crop on mobile:** if a wide banner reads badly on a phone, use `getImageProps` with `<picture>` to serve a separate mobile crop.

### Other notes

**`experimental.inlineCss` is on, after measuring it.** Lighthouse 13.9 mobile, median of 5 alternating runs per build, on a local production server:

| Build | FCP | LCP | TBT | Page HTML (gzip) |
|---|---|---|---|---|
| CSS in a separate file | 1063 ms | 1063 ms | 18 ms | 28.6 KB |
| CSS in the HTML | 948 ms | 948 ms | 25 ms | 73.3 KB |

The page paints 115 ms sooner because it no longer waits for a stylesheet. The cost is about 45 KB more HTML on every visit, because the styles are repeated in the RSC payload. That suits a page of mostly first-time visitors. Turn it off if the site grows or returning visitors matter more.

**Partial Prefetching has no visible effect here,** because the site has one route. It is set to match the framework defaults.

**If live data is wanted later:** put it in a `'use cache'` function with `cacheLife('hours')`. The page stays fully static, and `ensureStatic` still passes.

---

## 4. Build steps

1. **Reference:** you save full-page screenshots of solana.com at 375, 768 and 1440 px in `docs/reference/`. Keep them out of anything published.
2. **Scaffold:**
   - Run `git init -b main` in the repo root.
   - Run `create-next-app` with TypeScript, Tailwind, ESLint, `src/` and `--disable-git`. Its own git step also makes an "Initial commit"; turning it off leaves the first commit to you.
   - Add `docs/reference/` to `.gitignore`, because the screenshots show third-party branding.
   - Run `shadcn init --base base` and add the six primitives.
3. **Foundation:** config, tokens, fonts, `Container`, `SectionHeading`, `GradientBackdrop`, `Wordmark`.
4. **Header and footer,** including the mobile sheet.
5. **Static sections:** hero, logo strip, performance, institutions, community.
6. **Interactive parts:** carousel and its three sections, activity filter, Get Started dialog.
7. **Polish:** animation, focus states, metadata, favicon, demo notice.
8. **Verify,** then write a README covering setup, structure, sources and licences.

---

## 5. Verification

Uses the `verify-prod-build` skill: a separate build folder and a port other than 3000, so your servers and `.next` are untouched.

| Check | Pass condition |
|---|---|
| Build output | `/` is listed as `○ (Static)` |
| Static rule works | Temporarily adding `await cookies()` makes the build fail; then revert |
| Complete shell | With JavaScript off, every section and heading is visible |
| No streaming | The prerendered HTML has no `$RC("B:` marker |
| Client boundary | `"use client"` appears only in `ui/` and the 4 listed components |
| Responsive | Playwright screenshots at 375, 768, 1280 and 1440 px match the references in layout, with no horizontal scroll |
| Image sizes | At 375, 768 and 1440 px (1x), each card's `currentSrc` width matches its `sizes` preset; repeat at 375 px and 3x |
| Interaction | Menus, dialog, tabs, filter and carousel work by keyboard and touch |
| Accessibility | No axe violations in our own markup (Base UI's focus guards trigger `aria-hidden-focus` while a dropdown is open); reduced motion stops the hero drift and reveals |
| Performance (targets, Lighthouse mobile, median of 5 runs) | LCP ≤ 2.0 s, CLS ≤ 0.05, TBT ≤ 150 ms |
| Code quality | `tsc --noEmit` and ESLint are clean |

---

## Out of scope

Backend, database, auth, blockchain calls, other routes, i18n, light theme and deployment.
