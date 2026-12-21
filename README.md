# Northlane

A responsive landing page that recreates the layout and look of the [solana.com](https://solana.com) homepage, built for learning and demonstration.

> Unofficial educational demo. Not affiliated with Solana. The Northlane brand, companies, figures and events are fictional.

**Built with:** Next.js 16.5 (App Router), React 19, Tailwind CSS 4, and shadcn/ui on Base UI.

## Run it

You need Node.js 20.9 or later and pnpm 10.

```bash
pnpm install
pnpm dev      # http://localhost:3000
```

| Command | What it does |
|---|---|
| `pnpm build` | Type-checks and builds for production |
| `pnpm start` | Serves the production build |
| `pnpm lint` | Runs ESLint |

## Before you deploy

Link previews need the site's full address. Next.js works it out on Vercel. On any other host, set `metadataBase` in `src/app/layout.tsx`; otherwise previews point to `localhost`.

## Project structure

```text
src/
├── app/            # Root layout, page, theme, icons, link preview image
├── assets/         # Card artwork
├── components/
│   ├── layout/     # Header, menus and footer
│   ├── sections/   # One file per page section
│   ├── shared/     # Building blocks used by the sections
│   └── ui/         # shadcn/ui primitives
├── content/        # Text, links and figures shown on the page
└── lib/
```

## Common changes

| To change | Edit |
|---|---|
| Text, links or figures | The matching file in `src/content/` |
| Brand name and demo notice | `src/content/site.ts` |
| Colours and text styles | `src/app/globals.css` |
| Section order | `src/app/page.tsx` |
| Card widths | The section file, and `sizes` in `src/components/shared/card-image.tsx` |

## How it works

- **Fully static.** The page is built once and served as is. `ensureStatic` in the root layout makes the build fail if a route starts depending on the request, for example by reading cookies.
- **Little client code.** Sections are server components. Only the mobile menu, carousel, updates filter and Get Started dialog run our own code in the browser.
- **CSS instead of heavy graphics.** Gradients and scroll effects replace the original's WebGL scenes. Motion stops for visitors who prefer reduced motion.
- **Images sized to the screen.** Each card type states its width at every breakpoint, so phones and tablets download smaller files.

Two things to watch for:

- Use `overflow-clip`, not `overflow-hidden`, around anything with the `reveal` class. Otherwise the scroll effect stops working.
- Name new text styles `type-*`, not `text-*`. The `cn()` helper can mistake a custom `text-*` size for a colour and drop it.

[docs/plan.md](docs/plan.md) covers what was simplified from the original, the layout, and the measurements behind these choices.

## Sources and licences

| Item | Source |
|---|---|
| Layout, colours and some measurements | Follow the original, based on the [solana-com repository](https://github.com/solana-foundation/solana-com) (GPL-3.0). The components were written separately, and no image, font or logo files were copied |
| Fonts | [Geist](https://github.com/vercel/geist-font), SIL Open Font License |
| Icons | [Lucide](https://lucide.dev), ISC License |
| UI primitives | [shadcn/ui](https://ui.shadcn.com) and [Base UI](https://base-ui.com), MIT License |
| Artwork, logos and text | Made for this project. Common labels such as "Events" and "Get started" match the original |

This project's own code and artwork are available under the [MIT License](LICENSE). The licence doesn't cover the Solana name or branding, and fonts and packages keep their own licences.
