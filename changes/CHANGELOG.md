# Change log

Newest first. One entry per task. Entries are never rewritten once recorded.

---

## 2026-11-16 — SEO Phase 2: Core Web Vitals (SEO-04, SEO-05, SEO-08)

**Scope:** Next.js web app at repo root. Implements Phase 2 of `docs/SEO_AUDIT.md`.
Done redesign-safe: none of it depends on the current dark palette, so the
`docs/DESIGN_SPECIFICATION.md` v2.0 white redesign (still undecided) can land on
top without redoing this work. Flutter app untouched.

### Added

- `components/BookingModalProvider.tsx` — client provider holding the booking
  modal's open state and the chosen service, exposing `useBookingModal()`. The
  modal itself is behind `next/dynamic`, so its chunk is fetched on first click
  rather than on page load. Server-rendered `children` pass straight through, so
  wrapping a tree in it does **not** make the tree a client component.
- `components/BookNowButton.tsx` — the single interactive leaf on the route and
  service detail pages.
- `app/globals.css` — `.reveal` (CSS scroll-driven reveal) and `.pop-in` (enter
  animation for conditionally mounted UI), replacing framer-motion.

### Changed

- **framer-motion removed entirely** — every component, plus the dependency
  (`pnpm remove framer-motion`) and its `optimizePackageImports` entry. The
  `whileInView={{ opacity: 1 }}` pattern was emitting `style="opacity:0"` into
  the prerendered HTML, so the page stayed invisible until hydration finished.
  `.reveal` is additive instead: content is visible by default and the animation
  is layered on only behind `@supports (animation-timeline: view())` and
  `prefers-reduced-motion: no-preference`, so bots, Safari/Firefox and
  reduced-motion users get the finished state with zero JavaScript.
- `components/Hero.tsx` — rewritten. All five slides render into the HTML and
  crossfade with a CSS `opacity` transition; slide 1 is `loading="eager"` +
  `fetchPriority="high"` (Next 16 deprecates `priority`), the rest lazy. Scroll
  parallax dropped — it cost a main-thread scroll listener for a decorative glow.
  The booking-widget heading is now `<h2>`, not `<h3>` (heading order).
- `components/HomePage.tsx` is a server component; 13 sections (CorporateTrust,
  FeatureHighlights, Reviews, WhyChooseUs, CityCoverage, ContactLocations,
  Footer, MarqueeBar, RatingBadge, TravelGuides, FloatingWhatsApp, AboutSection,
  BookingProcess) dropped `"use client"` altogether. Navbar, Fleet, Services,
  PilgrimageSection, PopularRoutes, Gallery, FAQSection and BookingModal stay
  client but no longer take `onOpenBookingModal` — they call `useBookingModal()`.
- `app/routes/[slug]/RouteDetailClient.tsx` → `RouteDetail.tsx` and
  `app/services/[slug]/ServiceDetailClient.tsx` → `ServiceDetail.tsx`: both are
  now server components (the "Client" in the name had stopped being true). Their
  `page.tsx` wraps them in `<BookingModalProvider>`; the duplicated `useState` +
  `<BookingModal>` pair in each is gone.
- **All 10 remaining raw `<img>` tags → `next/image`** (SEO-04): AboutSection,
  Fleet, Footer, Gallery, Navbar, PilgrimageSection, Services, TravelGuides,
  RouteDetail, ServiceDetail. Card images use `fill` with per-breakpoint `sizes`
  matching their actual grid; logos keep intrinsic `width`/`height`. Every one
  already sat in a fixed-height container, so no layout shift was introduced.
- `next.config.ts` — `images.qualities: [70, 75]`. Next 16 only serves qualities
  on this allow-list (default `[75]`), and the hero slides use 70.
- `public/images/**` — all 18 source JPEGs re-encoded with mozjpeg q82,
  progressive, 4:2:0. **Dimensions deliberately unchanged**: these are the
  masters `next/image` derives every srcset entry from, so downscaling them would
  cap the quality of all derivatives.
- Dropped nine unused `lucide-react` imports and one unused map index left behind
  by the conversion.

### Trade-off accepted

`AnimatePresence` exit animations are gone: dropdowns, the mobile drawer, the
accordion and the lightbox animate *in* and then disappear instantly instead of
fading out. Keeping a node mounted for a 0.2 s exit fade was the only thing
requiring framer-motion in the critical bundle. This is recorded in the CSS.

### Threat model

Low risk: no new endpoint, no user input, no data store, no auth path. One note
worth stating — the booking modal still hands its payload to `wa.me` via
`window.open`, i.e. **personal data (name, phone, email, trip details) leaves to
WhatsApp with no consent notice and no consent record**. That is unchanged by
this phase and is Phase 4 / DPDP work (SEO-11); it is called out here so it is
not mistaken for something Phase 2 reviewed and cleared. `next/image` is pointed
only at local `/public` paths — no `remotePatterns`, so it cannot be driven as an
open image proxy (SSRF).

### Verification

Measured on the same machine, same method, before (Phase 1 tip) vs after.

| Check | Command | Before | After |
|---|---|---|---|
| Homepage initial JS, gzipped | sum of `<script src>` in `.next/server/app/index.html` | 260 KB | **206.6 KB** |
| `style="opacity:0"` in prerendered homepage HTML | same file | 83 | **0** |
| Source images on disk | `du -sh public` | 12.9 MB | **3.2 MB** (−79 %) |
| Hero LCP image over the wire | `curl -H 'Accept: image/avif'` at `w=1200&q=70` | 386 KB JPEG | **40.9 KB AVIF** |
| Cold production build | `rm -rf .next && npx next build` | 57 s | **20 s**, 55/55 static |
| Type check | `npx tsc --noEmit` | clean | **clean** |
| Lint | `npx eslint .` | 0 errors, 19 warnings | **0 errors, 0 warnings** |
| Raw `<img>` tags in source | `grep -rn '<img' app components` | 10 | **0** |
| Server smoke test | `next start` + `curl` on `/`, both detail pages, `/nope`, `/sitemap.xml` | — | **200/200/200/404/200**, AVIF negotiated |

**Not verified here, and why:** no browser is available in this environment
(no Playwright/Puppeteer installed), so the following were **not** exercised:
real Lighthouse/CWV numbers, the `.reveal` and `.pop-in` animations rendering,
modal open/close, and React hydration warnings at runtime. Those need a browser
run on a deployed or locally-opened build before this phase is called finished.

### Known gaps opened or left open

- 🔴 **The 170 KB initial-JS budget is unreachable as configured.** The custom
  404 renders zero client components and still ships **173.4 KB gzipped** — that
  is the Next 16 + React 19 app-router floor on this setup. All app code on the
  homepage accounts for only ~33 KB of the 206.6 KB. Nothing left to trim at the
  application layer; the remaining lever is the framework baseline itself.
- 🟠 Hero source images are only **1024 × 682**. For a full-bleed hero that is
  below desktop resolution, so `next/image` has nothing to serve above 1024 px
  and the LCP image is soft on large screens. Needs higher-resolution originals
  from the owner — an asset problem, not a code one.
- 🟠 SEO-06 — breadcrumbs still resolve to `/#routes` / `/#services` fragments.
  Phase 3, unchanged.
- 🟡 `lucide-react` vs the Hugeicons-only rule — still flagged, still not
  migrated, still needs the owner's go-ahead.
- 🟡 No Lighthouse CI gate exists (no CI pipeline at all), so the CWV budget is
  not enforced on regression.

---

## 2026-11-16 — SEO Phase 1: metadata foundation, OG images, honest claims

**Scope:** Next.js web app at repo root. Implements Phase 1 of `docs/SEO_AUDIT.md`
(SEO-00, 01, 02, 03, 14, 16, 18, 19, 20). Flutter app untouched.

### Added

- `data/siteConfig.ts` — single source of truth for brand name, legal name, NAP,
  both phone numbers, WhatsApp, geo coordinates, areas served, languages, payment
  methods, theme colours, logo paths and search-console verification. Rating and
  passenger-volume figures are `null` and explicitly marked `UNVERIFIED`.
- `lib/seo.ts` — `pageTitle()` keeps titles within 60 characters *including* the
  brand suffix the root layout appends, dropping the qualifier instead of
  truncating; `metaDescription()` packs fillers best-fit to land inside 150–160;
  `canonicalUrl()`, `indexableRobots`, `indexablePage()`.
- `lib/og.tsx` — shared `next/og` template (1200 × 630, dark card, wordmark,
  eyebrow, headline, fact chips, footer). ASCII-only text because the bundled
  font has no glyph for `₹` or emoji; every `div` carries an explicit
  `display: flex` as satori requires.
- `app/opengraph-image.tsx`, `app/routes/[slug]/opengraph-image.tsx`,
  `app/services/[slug]/opengraph-image.tsx` — 25 generated share images. Next
  emits the matching `og:image:width/height/type/alt` and the Twitter fallbacks,
  so declared and real dimensions cannot drift.
- `app/not-found.tsx` — custom 404 with home/call CTAs plus links to the top six
  routes and services.
- `components/HomePage.tsx` — the former client homepage body, moved verbatim.
- `components/RatingBadge.tsx` — renders stars only when
  `siteConfig.reviews.rating` is set; otherwise a factual fallback line.

### Changed

- `app/page.tsx` is now a server component exporting `metadata`; the interactive
  body lives in `components/HomePage.tsx`. This was required for per-page
  canonicals and is the first step of SEO-08.
- `app/layout.tsx` — title template `%s | Taxiyaa`, 156-char default description,
  `viewport` export for `themeColor`. Removed: `keywords`, the layout-level
  canonical and `robots` (they leaked `index, follow` onto 404s), and the manual
  `<head>` block that duplicated `theme-color`, the verification meta, the icons
  and the manifest, and preconnected to Google Fonts that the site never loads.
  The `LocalBusiness` JSON-LD now reads from `siteConfig` and **no longer carries
  `aggregateRating`** — self-serving ratings on your own business node are against
  Google's structured-data policy and risk a manual action.
- `app/routes/[slug]/page.tsx`, `app/services/[slug]/page.tsx` — titles and
  descriptions built through `lib/seo.ts`; `keywords` and the hand-written
  `og:image` entries removed in favour of the colocated generators.
- `app/robots.ts` — dropped the `Disallow: /api/` for a directory that does not
  exist, added `host`, reads the URL from config.
- `components/Hero.tsx`, `components/Reviews.tsx`, `components/AboutSection.tsx`,
  `app/services/[slug]/ServiceDetailClient.tsx` — every "4.9 ★" and "10,000+
  passengers" claim is now gated on config and currently renders a verifiable
  fallback ("24/7 Dispatch Desk", "₹0 Surge Charges", "Languages Hindi / English /
  Marathi"). Nothing was invented to fill the gap.
- `components/Navbar.tsx`, `components/Footer.tsx` — logo path from config;
  fixed three pre-existing `react/no-unescaped-entities` errors.
- `public/taxyiaa-logo-light.webp` → `public/taxiyaa-logo-light.webp` (typo in the
  filename); removed the duplicate misspelled dark logo.

### Threat model

Low risk: no new endpoint, no user input, no data store, no auth path. The OG
routes are static-generated at build time from a fixed `generateStaticParams`
list and call `notFound()` on an unknown slug, so they cannot be driven as an
on-demand image renderer. `siteConfig` holds only already-public business data —
no secrets. `JSON.stringify` output still goes through `dangerouslySetInnerHTML`
for the JSON-LD, with build-time constants as its only input; hex-encoding that
payload is tracked as a hardening item, not a live hole.

### Verification

| Check | Command | Result |
|---|---|---|
| Cold production build | `rm -rf .next tsconfig.tsbuildinfo && npx next build` | ✅ compiled in 57 s, TypeScript clean, 55/55 static entries |
| Lint | `npx eslint .` | ✅ 0 errors, 19 warnings — all pre-existing (`no-img-element` → SEO-04; unused vars) |
| Titles ≤ 60 / descriptions 150–160 | HTML sweep over `.next/server/app/**/*.html`, entities decoded | ✅ 27 pages, 0 out of range |
| Canonicals | same sweep | ✅ present on every indexable page; absent on the 404 |
| 404 indexing | same sweep | ✅ `noindex` only, no canonical to the homepage |
| OG images | byte-level PNG header read on every `opengraph-image.body` | ✅ 25 images, all 1200 × 630, 0 wrong |
| `aggregateRating` / `keywords` | same sweep | ✅ 0 occurrences in built HTML |

**Not verified here, and why:** Rich Results Test, the WhatsApp/Facebook/X share
debuggers and Search Console all need a deployed URL. Lighthouse/CWV numbers are
Phase 2 work and are deliberately not quoted.

### Known gaps opened or left open

- 🟠 SEO-06 — breadcrumbs still resolve to `/#routes` and `/#services` fragments
  instead of real hub pages. Phase 3.
- 🟠 SEO-04 — 11 raw `<img>` tags and ~13 MB of photography remain. Phase 2.
- 🟡 `app/not-found.tsx` inherits the root layout title; Next 16 does not allow
  `metadata` on `not-found.tsx` (only experimental `global-not-found.js`). No
  indexing impact — Next injects `noindex` itself.
- 🟡 No CI pipeline exists, so the SEO-00 "clean step in CI" has nowhere to go yet.
- 🟡 Project uses `lucide-react`, which conflicts with the Hugeicons-only rule.
  Flagged, not migrated — a migration needs the owner's go-ahead.

Owner-only follow-ups are listed in `docs/owner-todo.md` under 2026-11-16.
