# Change log

Newest first. One entry per task. Entries are never rewritten once recorded.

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
