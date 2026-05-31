# OYA Maldives — marketing site

A production-quality, animated, multi-page marketing website for **OYA Maldives**,
an eco-conscious surf guesthouse on Himmafushi Island. The visual language is a
warm, sun-faded *"travel scrapbook on a floating ivory card"* aesthetic: a blurred
tropical backdrop, a large rounded chalk-white panel, gold script eyebrows over
loud uppercase display headlines, and tactile paper-craft devices (torn edges,
taped notes, a polaroid clothesline).

## Tech stack

- **Next.js 16** (App Router) + **TypeScript**
- **Tailwind CSS v4** (tokens live in `src/app/globals.css` via `@theme`)
- **motion** (Framer Motion) for component + scroll animation
- **lenis** for smooth scrolling
- `next/font` (Google) for the type system, `next/image` for photography
- No CMS / backend — content lives in typed files under `src/content`

## Getting started

```bash
npm install
npm run dev      # http://localhost:3000  (Turbopack)
npm run build    # production build (static prerender)
npm start        # serve the production build
```

Re-run the image pipeline (only needed if you swap raw photos):

```bash
node scripts/process-images.mjs
```

## Where the design tokens live

All tokens are defined once in [`src/app/globals.css`](src/app/globals.css):

- **Colors / fonts / radii / shadows** → the `@theme` block. These generate
  Tailwind utilities (`bg-chalk`, `text-clay`, `rounded-card`, `font-display`,
  `shadow-soft`, …) **and** CSS variables (`--color-clay`, etc.).
- **Layout rhythm** (`--frame-margin`, `--content-pad`, `--section-pad`, `--maxw`)
  → the `:root` block, with responsive overrides at the 1024px / 640px breakpoints.

Key palette: `--chalk #F6F1E7` (card) · `--clay #C16A43` (primary terracotta) ·
`--honey #CE9A57` (script) · `--teak #33271C` (warm near-black text) ·
`--lagoon #3E8C8C` (surf-only cool pop).

Type roles: **Fraunces** (display, uppercase, SOFT+WONK axes) · **Pinyon Script**
(honey eyebrows) · **Poppins** (body/UI) · **Cormorant Garamond** (wordmark +
"promise" serif lines).

## Reusable building blocks

`src/components/ui` — `FloatingCard`, `SectionHeader`, `PageHeader`, `ArrowPill`,
`TornEdge`, `TapedNote`, `Polaroid`, `Clothesline`, `PalmWatermark`, `Accordion`,
`Monogram`, `SeasonStrip`, `Emblem`/`Logo`, `Reveal`, `ImagePlaceholder`.
`src/components/layout` — `Nav`, `Footer`, `SmoothScroll` (Lenis + reduced-motion),
plus `template.tsx` for the page-transition fade.

## Asset map

Raw uploads were copied, **cropped to strip Instagram chrome** (side arrows +
bottom dots) and converted to `.webp` (+ `.jpg` fallback) by
[`scripts/process-images.mjs`](scripts/process-images.mjs):

| Raw screenshot | → `public/images/` | Used for |
|---|---|---|
| 204119 | `exterior-sign` | About hero |
| 204140 | `signage-bougainvillea` | About teaser, gallery |
| 204151 | `terrace-lounge` | Rooms (Family), gallery |
| 204202 | `palm-detail` | Backdrop source, gallery |
| 204211 | `surf-break` | **Hero**, surf section/page |
| 204245 | `room-cane-warm` | Rooms (Garden), gallery |
| 204252 | `room-clean` | **Rooms (Ocean)**, FAQ image |
| 204313 | `common-pingpong` | Why OYA, gallery |
| 204329 | `restaurant-burger` | Restaurant strip, gallery |
| `464069959…n.jpg` | `oya-emblem` | brand mark (also recreated as inline SVG in `Emblem.tsx` + `app/icon.svg`) |

`backdrop.webp` is `palm-detail` downscaled, darkened and pre-blurred for the
fixed FloatingCard backdrop.

## Content you should replace before launch

- **Testimonials** — `src/content/testimonials.ts` holds **original placeholders**
  (monogram avatars, no fake faces). Swap in verified Tripadvisor/Google reviews.
- **Gallery photos** — `src/content/gallery.ts` has 3 labelled
  `galleryPlaceholders` (sunset/jetty, surfer with board, breakfast spread). Add
  the real photos and they'll slot into the masonry grid + lightbox.
- **Exact rates** — `src/content/rooms.ts` uses "from" prices ($81–$111). Confirm
  current nightly rates.
- **Tripadvisor link** — `site.tripadvisor` in `src/content/site.ts` points to the
  generic Tripadvisor home; replace with the live OYA listing URL.

Every primary CTA opens WhatsApp via `wa.me` (`waLink()` in `site.ts`); the contact
form composes a prefilled WhatsApp message client-side — there is no backend.

## Notes & judgment calls

- **Tailwind v4 + Next 16**: the scaffold ships Tailwind v4 (CSS-first `@theme`),
  so tokens live in CSS rather than a `tailwind.config.js`. ESLint was omitted at
  scaffold time to keep builds clean; add it back if desired.
- **Image optimization** uses the default `next/image` loader (works with
  `next build` / `next start`). For a fully static host, set
  `images: { unoptimized: true }` in `next.config.ts` — sources are already
  pre-optimized webp, so quality is preserved.
- **Reduced motion** is honored via `<MotionConfig reducedMotion="user">` (drops
  transforms, keeps opacity fades) and Lenis is disabled when the user requests it.
- The OYA emblem is hand-recreated as inline SVG (a thin circle crossed by a
  tapered "sun-on-the-water" wave) so it scales crisply in the nav, footer and
  favicon.

## Routes

`/` (long-scroll home) · `/rooms` · `/surf` · `/gallery` (lightbox) ·
`/testimonials` · `/about`.
