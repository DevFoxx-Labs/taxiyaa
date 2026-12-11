# Change log

Newest first. One entry per task. Entries are never rewritten once recorded.

---

## 2026-12-10 — Fix duplicate React key in the home services grid

**Why:** dev console error "two children with the same key
`/mumbai/tempo-traveller`". Both `bus-tempo-traveller-booking` and
`maharaja-tempo-traveller-force-urbania` redirect to that page
(`data/serviceRedirects.ts`), and `LinkCards` keyed cards by `href`.

**Scope:** `/` and `/hi` services grid. No visual or URL change; both cards stay.

### Changed
- `components/landing/blocks.tsx`: `LinkCard` gets an optional `id`, used as
  the key (falls back to `href`).
- `components/landing/home-sections.tsx`: `ServicesGrid` sets `id` to the
  service slug.

### Verified
- `npx tsc --noEmit` passes. The console no longer showing the error has not
  been checked in the browser yet.

---

## 2026-12-11 — MFA end-to-end test; fix: recovery codes were never shown

**Why:** ADMIN-15 — the MFA flow had only unit tests. The browser extension was
still not connected, so the flow was tested by submitting the real forms the
way a browser without JavaScript does.

### Fixed (bug found by the test)
- After enrolment the admin **never saw the recovery codes**: the action set
  the session cookie, Next re-rendered `/admin/login/mfa`, and the page's
  "already signed in → /admin" check redirected before the codes were shown.
  The codes still existed in the database, but nobody could know them, so a
  lost phone meant a CLI reset.
- Now the action seals the codes (AES-256-GCM, bound to the admin's id) into a
  10-minute httpOnly cookie `__Host-taxiyaa_admin_codes` and redirects to the
  new page `/admin/login/recovery-codes`. That page shows them only with that
  admin's session; "I have saved them" deletes the cookie.

### Added
- `app/admin/login/recovery-codes/` (page + view),
  `acknowledgeRecoveryCodesAction`, `setRecoveryFlash` / `readRecoveryFlash` /
  `clearRecoveryFlash` in `lib/auth/mfa.ts`.
- `tests/e2e/admin-mfa.e2e.mts`: 27 checks against the local dev server.

### Changed
- `mfa-form.tsx`: the in-form recovery-codes view is removed (it could never
  appear). `MfaState` no longer carries codes.

### Threat model (additions)
| Abuse case | Stopped by |
| :--- | :--- |
| Codes read from the browser cookie | Encrypted + authenticated, httpOnly, 10 min, deleted on acknowledge (prevent) |
| Someone else's codes cookie replayed | Page requires a session **and** the sealed user id must match it (prevent; tested F4) |

### Verified (local dev server, DB 127.0.0.1/taxiyaa)
- E2E: **27/27 pass**. Included: wrong password; challenge ≠ session;
  enrolment; codes page (encrypted cookie, refresh, no session, acknowledge,
  gone afterwards); account page "10 of 10" → "9 of 10"; wrong code on
  regenerate; replay refused; next-step code accepted; recovery code
  (lower-case) works once; repeated wrong codes → back to password; MFA page
  without a challenge; `--reset-mfa` revokes a live session.
- Audit log for the test account: `auth.login` ×3, `auth.mfa_challenge` ×4,
  `auth.mfa_failed` ×7, `auth.login_failed`, `auth.login_blocked`,
  `auth.mfa_enrolled`, `auth.recovery_code_used`, `auth.mfa_reset`; no audit
  row contains a code-like value.
- `pnpm typecheck`, `pnpm lint`, `pnpm test` (10/10): clean.
- Three temporary `@taxiyaa.test` accounts were created and deleted; their
  audit rows remain (append-only log).
- **Not verified:** the JavaScript path in a real browser, parallel requests,
  the 5-attempt limit on its own (ADMIN-15).

---

## 2026-12-10 — Next.js 16.3.5 → 16.4.6 (security), ADMIN-14

**Why:** `pnpm audit --prod` reported 19 advisories (3 critical, 4 high),
including unauthenticated remote code execution in Image Optimization and in
`next/og`, both used by this site.

**Scope:** dependencies only; no code or behaviour change.

### Changed
- `next` and `eslint-config-next` 16.3.5 → 16.4.6 (pinned). 16.4.6 is the
  smallest release that satisfies every advisory (highest requirement
  `>=16.4.5`); 16.5.x was not taken because a minor bump is a separate change.
- Lockfile: `source-map-js` 1.2.1 → 1.3.0 (inside `postcss`'s existing
  `^1.2.1` range); `sharp` 0.35.6 comes with the new `next`.

### Verified
- `pnpm audit --prod`: **No known vulnerabilities found** (was 19).
- `pnpm typecheck`, `pnpm lint`, `pnpm test` (10/10): clean.
- `pnpm build` (`NEXT_DIST_DIR=.next-verify`): passes; the route table
  (static/SSG/dynamic per route, revalidate times) is identical to the
  16.3.5 build.
- Initial JS per route (gzip, from the built HTML): `/` 184.7 → 185.8 KB,
  route/Mumbai/FAQ pages 178.7 → 179.8 KB (+1.1 KB, framework runtime).
  Still over the 170 KB budget, as before (PERF-01).
- `next start` smoke test: `/`, `/hi`, a route page, a Mumbai page, `/faqs`
  → 200; OG images → `image/png`; `/sitemap.xml` → XML; old `/services/…`
  URL → 308; `/_next/image` for a local image → 200, for an off-site URL →
  400; `/admin` and `/admin/login/mfa` without cookies → 307 to login.
- **Not checked:** a visual diff of the pages and a Lighthouse run.
- Upgrade guide `upgrading/version-16.md` re-read: nothing this project uses
  changed between 16.3 and 16.4 (proxy, async request APIs, OG params were
  already migrated).

---

## 2026-12-10 — Admin MFA (TOTP + recovery codes), ADMIN-01

**Why:** Phase 0 of `docs/ADMIN_CMS_PLAN.md`. Once the whole site is edited
from `/admin`, a stolen password must not be a site takeover.

**Scope:** admin sign-in, My account, CLI, schema. No public-site change.

### Threat model (High tier)
| Abuse case | Stopped by |
| :--- | :--- |
| Stolen / reused password | Password only issues a 5-min challenge, never a session (prevent) |
| Guessing codes | 5 attempts per challenge, spent atomically before checking; wrong codes feed the account lockout and IP/email throttle (prevent); `auth.mfa_failed` logged (detect) |
| Replaying a seen code | `totp_last_step` advanced with a conditional UPDATE (prevent) |
| Reusing a recovery code | HMAC-only storage, conditional `used_at` UPDATE (prevent); `auth.recovery_code_used` (detect) |
| Old session from before MFA | `getSession()` revokes sessions of accounts without MFA (prevent) |
| Database dump | TOTP secret AES-256-GCM encrypted; codes and cookie secrets HMAC'd (prevent) |
| Hijacked session mints recovery codes | Regeneration needs a current TOTP code, throttled (prevent) |
| Lost phone | Recovery codes; `--reset-mfa` CLI revokes all sessions (recover) |

### Added
- `lib/auth/totp.ts` (RFC 6238 on `node:crypto`, no new dependency),
  `lib/auth/secret-box.ts`, `lib/auth/mfa.ts`.
- `/admin/login/mfa` (enrolment + verification), "Two-step sign-in" card on
  My account, `pnpm admin:create --reset-mfa`, `pnpm test`.
- Migration `drizzle/0001_admin_mfa.sql` (additive: tables
  `admin_mfa_challenges`, `admin_recovery_codes`; nullable `admin_users.totp_*`).
  Rollback: drop the two tables and the three columns.
- `docs/features/admin-sign-in-mfa.md`; gaps ADMIN-15 … ADMIN-18.

### Changed
- `loginAction` starts a challenge instead of a session; `proxy.ts` lets
  `/admin/login/*` through without a session cookie.

### Verified
- `pnpm test`: 10/10 pass (RFC 4226 + RFC 6238 vectors, recovery codes,
  encryption tamper check). `pnpm typecheck` and `pnpm lint` clean.
- Migration applied to the **local** DB (127.0.0.1/taxiyaa); tables and
  nullable columns checked.
- HTTP: `/admin/login/mfa` without / with a forged challenge cookie → 307 to
  `/admin/login`; forged session cookie on `/admin` → 307.
- **Not verified:** the full sign-in flow in a browser (extension not
  connected) — ADMIN-15.
- `pnpm audit --prod`: 19 advisories, all in `next` / `sharp` /
  `source-map-js` (ADMIN-14, pre-existing); none from this change.

---

## 2026-12-09 — Admin CMS plan (docs only)

**Why:** the owner wants every piece of visible website content, on the home
page and the detail pages, to be editable from `/admin`, on Supabase's free
tier, while keeping Hostinger's MySQL as an option, with hosting on Vercel.

**Scope:** documents only; no code, schema or data change.

### Added
- `docs/ADMIN_CMS_PLAN.md`: content inventory, dual-database architecture
  (one repository layer, Postgres/Supabase + MySQL/MariaDB adapters, parity
  tests, `cms_` table prefix), Supabase free-tier budget, Vercel notes, data
  model, home section ordering rules, publish flow, permission-based roles
  with a separate vendor scope, threat model and phases CMS-00..41.

### Changed
- `docs/PRD.md`: decisions D8–D12, version 0.4.
- `docs/owner-todo.md`: 2026-12-09 items (Hindi fallback, Vercel plan,
  Hostinger Remote MySQL, Supabase project).

### Threat model
Recorded in the plan §10. Nothing is built yet, so nothing is enforced yet.

---

## 2026-12-06 — Number plates blurred in fleet photos

**Why:** the owner asked for the number plates to be blurred.

**Scope:** 4 image files only; no code, copy or data change.

### Changed
- Plates blurred (Gaussian, unreadable at full size) in
  `assets/fleet/urbania/urbania-front.webp`, `urbania-side.webp`,
  `assets/fleet/tempo-traveller/tempo-traveller-front.webp` and
  `tempo-traveller-side.webp`, re-encoded from the originals (WebP q74). The
  other photos show no plate.

### Verified
- Each blurred plate checked by eye in a zoomed crop: no characters readable.

---

## 2026-12-06 — Real tempo traveller photos; Maharaja traveller removed

**Why:** the owner sent photos of the fleet's own tempo traveller, and said
the Maharaja 1x1 traveller and its luxury features (Smart TV, ambient lights,
Wi-Fi, individual AC, recliners) are not in the fleet. Today the fleet has
this Force Urbania and this tempo traveller, so the site describes only those.

**Scope:** public copy on `/`, `/hi`, `/services`, `/mumbai/tempo-traveller`
(+ Hindi), the Goa and Jyotirlinga route pages, the header "Our vehicles"
menu. No new endpoint, input, stored data, processor or tracker.

**Threat model / privacy:**
- **People in photos (DPDP):** the person behind the windscreen is blurred in
  both exterior shots; the bystanders at the left of the side view are
  cropped off.
- **Third-party trademark:** the seat covers carry an embroidered Mercedes-Benz
  logo. On a Force vehicle that could suggest a link to Mercedes, so the logos
  are blurred (owner TODO 2026-12-06 #1).
- **Consumer protection:** removed promises the fleet cannot keep (above).
  Vehicle text now lists only what the photos show.
- **URLs:** the catalog slug `maharaja-tempo-traveller-force-urbania` is kept,
  so the old `/services/...` URLs still 308 to `/mumbai/tempo-traveller`.

### Added
- `assets/fleet/tempo-traveller/` — 5 WebP photos (cabin, front, seats, side,
  ceiling), 31–46 KB each.
- `tempoTravellerPhotos` in `data/fleetPhotos.ts`; `mumbaiPagePhotos` now maps
  a page to a **list** of sets. The tempo traveller page shows "Inside our
  tempo traveller" (`#photos`) then "Inside our Force Urbania" (`#photos-2`).

### Changed
- `data/servicesData.ts`: the "Maharaja Tempo Traveller & Force Urbania" entry
  is now **"Force Urbania Van"** (badge "Premium Van"), with the Maharaja
  vehicle, its ₹25/km rate and the luxury features removed. Tempo traveller
  features: "push-back reclining seats" and "HD audio-visual entertainment"
  replaced by what the photos show (leatherette seats with seat belts, AC roof
  vents, LED cabin lights, curtains).
- `data/mumbaiPages.ts` + `data/hi/mumbaiPages.ts`: tempo traveller page lead,
  facts, "Tempo traveller or Force Urbania?" section and FAQs rewritten.
- `components/landing/home-copy.ts`, `home-more-copy.ts`, `content.ts`: the
  Maharaja row is gone from the home fleet table (EN + HI); the FAQ is now
  "tempo traveller vs Force Urbania"; the guide card, package and fleet-card
  text no longer name the Maharaja.
- `data/routesData.ts`: Goa → "Force Urbania, Premium Van (13 Seats)";
  Jyotirlinga → "Tempo Traveller, Group Minibus (17 Seats)". Hindi type labels
  updated in `route-page.tsx` and `lib/i18n.ts`.
- `lib/i18n.ts`: "Maharaja 1x1 recliner TT" removed from the header menu.

### Verified
- `npx tsc --noEmit`: clean. `eslint components/landing data lib`: clean.
- On the running dev server: `/`, `/hi`, `/services`, both tempo traveller
  pages, the Goa and Hindi Jyotirlinga route pages return 200 with no
  "Maharaja", "Smart TV" or "recliner" text; both photo sections render in
  each language; `/services/maharaja-tempo-traveller` lands on
  `/mumbai/tempo-traveller`.
- **Not verified:** a visual check at 320 px / desktop and Lighthouse.

### Gaps
- New: `FLEET-01` (unused old components still mention Maharaja),
  `FLEET-02` (other fleet claims unchecked). Owner TODO 2026-12-06 (second
  section) #1–#4.

---

## 2026-12-06 — Real Force Urbania photos on the tempo traveller page

**Why:** the owner sent real photos of the fleet's Force Urbania to use for
Urbania, so visitors see the actual vehicle instead of only AI artwork.

**Scope:** `/mumbai/tempo-traveller` and `/hi/mumbai/tempo-traveller` get a
"Real photos / Inside our Force Urbania" gallery under the fleet cards. No
new endpoint, input, stored data, processor or tracker.

**Threat model / privacy:**
- **Bystanders (DPDP):** one photo (close side view) showed people and their
  reflections at a hotel porch; it was left out. The other six show no
  recognisable person.
- **Metadata:** the files are re-encoded WebP; the originals had no EXIF/GPS
  and the WebPs carry none.
- **Number plate:** the front view shows the van's commercial plate. That is
  business, not personal data, but the owner may prefer it blurred (owner TODO).
- Images are static imports from `assets/`, served through `next/image`; no
  user-supplied URLs.

### Added
- `assets/fleet/urbania/` — 6 WebP photos (aisle, front, side, cabin,
  dashboard, seat backs), 56–165 KB each, quality 74.
- `data/fleetPhotos.ts` — photo sets with English + Hindi alt text, and
  `mumbaiPagePhotos` (page slug → set).
- `PhotoGallery` in `components/landing/blocks.tsx` — masonry columns that
  keep landscape and portrait shapes; width/height from the static import
  (no CLS), lazy-loaded (below the fold).
- `components/landing/mumbai-keyword.tsx` renders the `#photos` section when
  the page has a set.

### Verified
- `npx tsc --noEmit` and `eslint` on the changed files: clean.
- `next dev`: `/mumbai/tempo-traveller` and `/hi/mumbai/tempo-traveller` render
  the gallery with the right-language alt text; `/mumbai/car-rental` does not.
- **Not verified:** visual check at 320 px / desktop and Lighthouse (the
  browser extension did not respond).

---

## 2026-12-05 — Home page carries everything the live site shows; header dropdowns

**Why:** the owner wants the new design to keep every piece of information
the live home page (www.taxiyaa.com, `master`) shows, so search reach is not
lost in the switch. The live header's dropdown menus come across too.

**Scope:** public pages only (header and footer on every page; new sections
on `/` and `/hi`). No new endpoint, input, stored data, processor or tracker.

**Threat model:**
- **Links:** all menu and section links are internal paths from code or
  catalog data. The phone and WhatsApp links use the admin-managed numbers
  through `telHref` / `whatsappHref`, the same as before. The WhatsApp
  "Ask for this package" message uses fixed text plus a catalog title; nothing
  comes from the URL or the visitor.
- **External link:** one new one, the DevFoxx Labs credit, `rel="noopener"`.
- **False claims (consumer protection, not a code risk):** the live site's
  unconfirmed claims stay out (see "Not carried over").
- **DPDP:** no new personal data. `DPDP-01` is unchanged.

### Added
- **Header** (`components/landing/chrome.tsx`, every public page):
  - top bar with the badge, the services line and **both** phone numbers;
  - desktop (≥ 1024 px) dropdowns: **Our vehicles** (9), **Services** (15)
    and **Outstation routes** (all 12), plus About us, FAQs, Contact, the
    Hindi switch, Call and Book a cab. The dropdowns use CSS only: hover
    opens them, and keyboard focus (`:focus-visible`) does too. Each trigger
    is also a link to its index page, so a tap on a touch screen still lands
    somewhere useful;
  - below 1024 px: the `<details>` menu, with one accordion per dropdown.
  - Menu text lives in `ui.*.menu` / `ui.*.links` in `lib/i18n.ts`, in
    English and Hindi.
- **Home sections** (`components/landing/home-sections.tsx`, copy in
  `home-more-copy.ts`, English and Hindi):
  - all 12 services (`#services`);
  - 8 vehicles with seats, luggage, best use and the catalog rate (inside
    `#fleet`);
  - the 3 pilgrimage packages (`#pilgrimage`);
  - the cities we drive to (`#cities`);
  - Taxiyaa vs typical cab apps (`#why`);
  - About Taxiyaa (`#about`);
  - 4 trip guides (`#guides`);
  - Mumbai pickup areas and hours (`#areas`).
- **Route cards:** category and three highlights (from `keyAttractions`),
  plus a "See all routes" link.
- **FAQ:** 5 more of the live site's questions (rates, Maharaja vs regular
  TT, washroom buses, pilgrimage packages, GST invoices). The airport and
  one-way answers were filled out. The section id is now `#faqs`, matching
  the live `/#faqs` links.
- **Footer:** "Designed & developed by DevFoxx Labs" credit.

### Not carried over (waiting for the owner)
- Corporate client names (TCS, Reliance, HDFC …): `LAND-01`.
- The three named testimonials: owner-todo 2026-11-16 #3.
- "100% verified drivers", "100% guaranteed dispatch", "2-minute dispatch",
  GPS tracking, uniformed chauffeurs: owner-todo 2026-11-30 #4.
- Photo gallery: waiting for real photos (owner-todo 2026-12-01 #5).
- "56-seater" buses: the catalog says up to 52 seats, so the page says 52.

### Verified
- `pnpm typecheck`: clean. `pnpm lint`: clean. `pnpm build`: passes, and
  `/` and `/hi` are still static.
- Parity script against the built `/`: all 100 key terms from the live home
  page are present. That covers both phones, the address, every vehicle,
  route, pilgrimage temple, city and pickup area, the rates, GST and surge.
  All 28 internal links the live page had are present. So are the anchors
  `#about`, `#faqs`, `#contact`, `#services`, `#fleet` and `#routes`.
- Built CSS contains the dropdown, accordion and table rules.
- **Not verified:** a visual check at 320 / 390 / 1440 px and a Lighthouse
  run. The browser extension was not connected in this session.
- **Page size:** about 2,300 elements on `/`, against the live page's
  2,490. That is above the ~1,000 guideline, so it is logged as `LAND-07`.
  Every new section below the fold uses `cv-auto`.

Feature doc: `docs/features/home-landing-page.md`.

---

## 2026-12-01 — Floating WhatsApp widget (tablet and desktop)

**Scope:** public pages. No new endpoint, input, stored data, processor or
tracker.

**Threat model:**
- **Number tampering / open redirect:** the link target is the first
  admin-managed WhatsApp number and fixed message texts from `lib/i18n.ts`,
  built with `whatsappHref` (digits only, message percent-encoded). Nothing
  comes from the URL or the visitor.
- **Third-party loading:** no WhatsApp script, widget SDK or embed. It is a
  plain `wa.me` link, so nothing reaches Meta until the visitor taps a choice
  and presses send in WhatsApp. Links use `rel="noopener noreferrer"`.
- **DPDP:** the widget collects no personal data. Handing visitors to
  WhatsApp is still covered by the open gap `DPDP-01` (no Privacy Notice yet
  naming WhatsApp/Meta as a processor), which this does not change.

### Added
- `components/landing/whatsapp-widget.tsx`: a "Chat on WhatsApp" launcher at
  the bottom right. It opens a chat card with five trip choices (airport,
  outstation, local hire, tempo traveller/bus, something else), and each one
  opens WhatsApp with its message filled in. Text in English and Hindi
  (`ui.*.wa`; the Hindi is part of the draft for owner-todo #9).
- No client JavaScript. Open, close, Esc and click-outside come from the
  native `popover` attribute. The fade-in in `app/night-route.css` animates
  only opacity and transform, and is off under reduced motion.
- Mounted in `LandingPage` and `PageShell`, so it is on every public page.
  It is hidden below `md` because phones already have WhatsApp in the bottom
  action bar, and it does not render when no WhatsApp number is set.

**Verified:** `npx tsc --noEmit` and `npx eslint components/landing
lib/i18n.ts` clean. In headless Chromium on `localhost:3000`: at 1440 px the
launcher opens the card, the five links point to `wa.me/<admin number>`, and
Esc closes it. At 390 px it is hidden and the bottom bar is unchanged. I did
not check a Hindi page in the browser, and did not take Lighthouse numbers
(the widget adds no JS, and it is fixed-position so it causes no CLS).

---

## 2026-12-01 — Buttons: rounded corners instead of pills

**Scope:** visual only. No new input, endpoint, data or tracker.

### Changed
- Every button and button-styled link in `components/landing/` (hero CTAs,
  header Book + nav links + language switch, booking submit, finale and CTA
  bands, FAQ jump chips, contact / Mumbai hub links) now uses `rounded-xl`
  instead of `rounded-full`, matching the inputs and mobile menu.
- Circles (step numbers, icon discs, dots, glows) and the hero badge keep
  `rounded-full`.

**Verified:** `npx eslint components/landing` clean. Not yet checked in the
browser.

---

## 2026-12-01 — Hindi route pages (/hi/routes and 12 routes)

**Scope:** 13 new Hindi pages. The English `/routes` and `/routes/*` pages
now render from shared components; their visible output is unchanged, and
they gain hreflang and the language switch.

**Threat model:** static pages, no new input, endpoint or processor. The
Hindi WhatsApp text is percent-encoded by `whatsappHref`. `/hi/routes/[slug]`
accepts only real slugs: `getRouteBySlug` also matches ids such as
`route1`, and the page refuses them, so there is no duplicate URL.

### Added
- `data/hi/routes.ts`: Hindi title, description, highlights, sights and
  FAQs for all 12 routes. This is a word-for-word rendering of the English
  fields; distance, time, fares and vehicles still come from
  `data/routesData.ts`. It is a draft (owner-todo #9).
- `components/landing/route-page.tsx`, the route page for both languages:
  - Hindi copy for "plan your trip" and the four generated FAQs;
  - Hindi seat/berth labels, vehicle types and fare words
    ("₹2,499 फ़िक्स्ड / ₹12 प्रति km");
  - "650 km सर्किट".
- `components/landing/routes-index.tsx`: `/routes` and `/hi/routes`.
- `app/hi/routes/page.tsx`, `app/hi/routes/[slug]/page.tsx` (12 pages).

### Changed
- `HI_PATHS` now includes `/routes` and the 12 routes. As a result:
  - the footer route column, the hub and the keyword pages link Hindi to
    Hindi;
  - the sitemap lists 63 URLs.
- `app/routes/page.tsx` and `app/routes/[slug]/page.tsx` are thin wrappers
  with hreflang metadata.
- Hindi route pages reuse the English route OG card.

### Verification
- `pnpm lint` ✅, `tsc --noEmit` ✅.
- `NEXT_DIST_DIR=.next-verify pnpm build` ✅: 103/103 pages.
- **All 56 bilingual pages (28 pairs, taken from the sitemap):**
  - each page's canonical points at itself;
  - en-IN, hi-IN and x-default point at each other;
  - wrapper `lang` is right;
  - each page has an `og:image`, and the JSON-LD parses;
  - titles ≤ 60 characters, descriptions 134–160.
- **404s:** `/hi/routes/route1`, `/hi/routes/nope` and `/routes/route1`.
- **Links:** `/hi/mumbai` links to all 12 Hindi routes; the English home
  page links to none.
- **Layout:**
  - `scrollWidth == innerWidth` at 320 and 390 px on `/hi/routes`, two Hindi
    routes and one English route;
  - a 1440 px screenshot of `/hi/routes/mumbai-to-shirdi-taxi`.
- **Not verified:** a native Hindi review, real devices, Lighthouse.

---

## 2026-12-01 — Hindi pages (/hi): Mumbai hub, 12 service pages, FAQs, Contact

**Scope:** 15 new Hindi pages with hreflang. The English pages were moved
onto shared components, so both languages render from one code path; their
output is unchanged apart from the hreflang links and the language switch.

**Threat model:** static pages, no new input, endpoint, processor or
tracker. The Hindi WhatsApp text is percent-encoded by `whatsappHref`, as
before. JSON-LD goes through `JsonLd`. DPDP: no new personal data.

### Added
- `lib/i18n.ts`:
  - `HI_PATHS`, the one list of bilingual pages;
  - `localHref` and `languageAlternates`;
  - the `ui` strings for en and hi;
  - Hindi labels for the catalog vehicles, plus place names and durations.
- **Hindi text** (drafts, owner-todo #9):
  - `data/hi/mumbaiPages.ts`: only words; vehicles, rates, images and links
    come from the English entry with the same slug;
  - `data/hi/faqs.ts`.
- **Shared page components:**
  - `components/landing/mumbai-keyword.tsx`, `mumbai-hub.tsx`,
    `faqs-page.tsx` and `contact-page.tsx`;
  - the English and Hindi routes both render them.
- **Routes:** `app/hi/mumbai`, `app/hi/mumbai/[slug]` (12 pages, unknown
  slugs 404), `app/hi/faqs` and `app/hi/contact`.
- **`/hi`:** 307 to `/hi/mumbai` until a Hindi home page exists.
- **Header language switch:**
  - "हिंदी" / "English", linking to the same page in the other language;
  - on the home page, it opens the Hindi hub.
- **`app/night-route.css`, `:lang(hi)` rules:**
  - the device's Devanagari font after Inter/Archivo;
  - no letter-spacing;
  - 1.3 line height on headings;
  - 700 in place of 900.

### Changed
- `SiteHeader`, `SiteFooter`, `MobileActionBar`, `PageShell` and the blocks
  take `locale`. `PageShell` sets `lang` on its wrapper.
- `indexablePage(path, { enPath, locale })` publishes the canonical plus
  `en-IN`, `hi-IN` and `x-default` alternates.
- Sitemap: 15 more URLs (50 in total), with `xhtml:link` alternates on
  every bilingual entry.
- Hindi pages set `og:locale` to `hi_IN` and reuse the English OG card.
- Contact cards can shrink (`min-w-0`). The Hindi labels pushed them 2 px
  past 320 px.

### Verification
- `pnpm lint` ✅, `tsc --noEmit` ✅.
- `NEXT_DIST_DIR=.next-verify pnpm build` ✅: 90/90 pages.
- **All 30 bilingual pages (15 pairs), production server:**
  - each page's canonical points at itself;
  - en-IN, hi-IN and x-default are correct and point at each other;
  - wrapper `lang` matches the page;
  - each page has an `og:image`, and the JSON-LD parses;
  - titles ≤ 60 characters, descriptions 135–160.
- **Routes:** `/hi` → 307 `/hi/mumbai`; `/hi/mumbai/nope`, `/hi/routes` and
  `/hi/about` → 404.
- **Layout:**
  - `scrollWidth == innerWidth` at 320 and 390 px on `/hi/mumbai`,
    `/hi/mumbai/car-rental`, `/hi/mumbai/corporate-car-rental`, `/hi/faqs`,
    `/hi/contact` and `/contact`;
  - screenshots of `/hi/mumbai/car-rental` at 1440 and 390 px: no clipped
    matras, and the theme is unchanged.
- The other edits made in the same tree during this work (`WhatsAppWidget`,
  rounded-xl buttons) build and pass with it.
- **Not verified:** a native Hindi review, real Android/iOS font rendering,
  Lighthouse.

---

## 2026-12-01 — SEO audit fixes: domain, duplicate pages, home heading, share images, route pages

**Scope:** fixes from the SEO audit. Public pages only, with no new endpoint,
input, processor or tracker.

**Threat model:**
- **Redirects:** destinations come from a fixed map in
  `data/serviceRedirects.ts`, never from the request, so they cannot be used
  as an open redirect.
- **JSON-LD:** on every page it now goes through the escaping `JsonLd`
  (SEO-21).
- **DPDP:** no new personal data. `DPDP-01` is unchanged.

### Fixed
- **SEO-24, domain:** `siteConfig.url` is now `https://www.taxiyaa.com`, the
  host the live site serves. Before, canonicals, the sitemap, robots and the
  JSON-LD pointed at `taxiyaa.com`, which 308-redirects to www.
- **SEO-25, duplicate pages:** nine `/services/*` pages targeted the same
  searches as `/mumbai/*` pages.
  - `next.config.ts` `redirects()` now 308s each slug, id and alias to its
    `/mumbai` page. Where an alias is shared, the first owner in catalog
    order wins, as `getServiceBySlug` does.
  - The home trip cards, the corporate and wedding links, the footer, the
    `/services` index, the 404 page and the sitemap link to the final URLs.
  - Aliases of the three remaining services redirect to their main slug.
- **Home heading:** the pill above the headline is now part of the `<h1>`
  and reads "Taxiyaa · 24/7 cab service in Mumbai", so the brand and the main
  search phrase are in the heading. The look is unchanged; the screenshot at
  1440 px was checked.
- **Home title and description:**
  - title: "Taxiyaa: 24/7 Cab Service in Mumbai & Outstation Taxi" (53);
  - description: 150 characters (was 164 and got cut off).
- **Share images:** `opengraph-image.tsx` added for `/mumbai`, the 12
  `/mumbai/*` pages, `/routes`, `/services`, `/faqs`, `/about`, `/contact`
  and `/get-a-quote`. Their `openGraph` metadata had dropped the root image.
- **Route pages, now in the Night Route design (`PageShell` + blocks):**
  - sections: an at-a-glance table, the fleet and fares, a "plan your trip"
    section, sights, FAQs, other routes and related `/mumbai` pages;
  - every fact comes from `data/routesData.ts`;
  - four FAQs are generated from the route data (distance, fare, one-way,
    night allowance);
  - Trip schema now has an `Offer` with the starting fare;
  - about 910 words per page, was about 490;
  - JS is 178 KB gzip, was 185 KB;
  - unknown slugs return 404.
- **Remaining service pages:** the same design. `RouteDetail.tsx` and
  `ServiceDetail.tsx` were deleted.
- **Data:**
  - "Vistara" was removed from the flight copy (it merged into Air India in 2024);
  - a hard-coded phone number was removed from a catalog FAQ.

### Added
- `siteConfig.sameAs`: empty until the owner sends the real profile URLs
  (owner-todo #6). The layout publishes it only when it is not empty.

### Verification
- `pnpm lint` ✅.
- `NEXT_DIST_DIR=.next-verify pnpm build` ✅: 75/75 pages.
- `tsc --noEmit` ✅ without the stale `.next/dev/types`.
- **Redirects, production server:**
  - `/services/airport-rental-car-transfer`, `/services/service2` and
    `/services/airport-transfer` → 308 to `/mumbai/airport-taxi`;
  - `/services/service9` → `/mumbai/tempo-traveller`;
  - `/services/flight-booking` → 308 to `/services/flight-air-ticket-booking`;
  - the three remaining service pages return 200, and `/services/nope` 404.
- **All 35 sitemap URLs:**
  - titles ≤ 60 characters;
  - descriptions 145–160 characters;
  - canonicals on `www.taxiyaa.com`;
  - each page has an `og:image`.
- **Chrome DevTools emulation:** `scrollWidth == innerWidth` at 320 and 390
  px on the home page, two route pages and a service page.
- **Not verified:** Lighthouse/PageSpeed, real devices, Google's Rich Results
  Test (it needs the public URL after the deploy).
- **Not done (logged):** Hindi pages (SEO-26), guides (SEO-27), the JS budget
  (PERF-01), reviews and photos (owner).

---

## 2026-12-01 — SEO content pages: Mumbai hubs, indexes, FAQs, About, Contact, Quote

**Scope:** 20 new indexable pages in the "Night Route" design, plus header,
footer and sitemap updates.
- **Structure:** taken from an audit of a competitor, urbancruise.in. Its 36
  URLs are vehicle hubs, occasion pages, about, contact, FAQs and a quote page.
- **Text:** all original. Nothing was copied, both for copyright and because
  Google filters duplicate copy out of results.

**Threat model:** static pages. No new endpoint, input or processor.
- **Quote page:** reuses the client-only booking widget, which opens `wa.me`.
  No personal data reaches this server (same as the landing entry).
- **JSON-LD:** the new `JsonLd` escapes `<`, `>` and `&`, so catalog or
  settings text cannot close the `<script>` tag. The older pages are logged as
  `SEO-21`.
- **Unknown slugs:** `/mumbai/*` slugs that do not exist return 404
  (`dynamicParams = false`). Verified.
- **DPDP:** no new personal data, tracker or purpose. `DPDP-01` is unchanged.

### Added
- **`/mumbai` city hub:**
  - sections: services, why Taxiyaa, areas served, routes, office (NAP) and FAQ;
  - schema: ItemList, WebPage and FAQPage.
- **`/mumbai/[slug]`:** 12 keyword pages, from `data/mumbaiPages.ts`:
  - slugs: car-rental, airport-taxi, outstation-cabs, tempo-traveller,
    mini-bus, bus-rental, luxury-car-rental, wedding-car-rental,
    corporate-car-rental, mumbai-darshan-cab, pilgrimage-tours and
    innova-crysta-on-rent;
  - each page has a hero, vehicles and rates (read from
    `data/servicesData.ts`), 2–3 sections, route links, an FAQ and related
    links;
  - schema: Service and FAQPage.
- **Index pages:** `/routes` and `/services`, with ItemList schema.
- **Info pages:**
  - `/faqs`: 21 questions in 5 groups, from `data/faqs.ts`;
  - `/about`, `/contact` and `/get-a-quote`.
- **Shared components:**
  - `components/landing/page-shell.tsx`: header, visible breadcrumbs with
    BreadcrumbList, footer and mobile bar;
  - `components/landing/blocks.tsx`: PageHero, Section, Prose, CheckList,
    VehicleGrid, LinkCards, FaqList, CtaRow and CtaBand.
- **`lib/jsonld.tsx`:** `JsonLd`, `breadcrumbList`, `faqPage` and `providerRef`.

### Changed
- **Header nav:**
  - now links to pages (Mumbai cabs, Services, Routes, FAQs, Contact) instead
    of home-page anchors;
  - `SiteHeader` and `MobileActionBar` take a `bookHref`: `#book` on pages
    with the widget, otherwise `/get-a-quote`.
- **Footer:** new "Mumbai" and "Company" columns, plus the full address (NAP).
- **`app/sitemap.ts`:** 44 URLs, with a fixed content date instead of the
  build time.
- **Route and service detail pages:** breadcrumbs and back links point at
  `/routes` and `/services`, and the fallbacks at `/contact`. This fixes
  `SEO-06`.

### Content rules followed
- Rates, seats and models come only from the catalog.
- No ratings, customer counts, client names, years in business, "verified"
  or "guaranteed" claims.
- Where the owner has given no rule (km counting, tolls, luggage,
  breakdowns), the answer says the quote states it (owner-todo 2026-12-01 #4).
- Not built: testimonials, careers, partner program, news (owner-todo #3).

### Verification
- `pnpm lint` ✅.
- `NEXT_DIST_DIR=.next-verify pnpm build` ✅: 74/74 static pages (was 55).
- `tsc --noEmit` ✅ without the stale `.next/dev/types`.
  - `pnpm typecheck` as written fails only on those generated files.
  - A running `next dev` generated them; the errors are not in source files.
- **Production server, every new page:**
  - one `<h1>` per page;
  - titles ≤ 60 characters including the suffix;
  - descriptions 148–160 characters;
  - a canonical URL pointing at the page itself;
  - the JSON-LD parses (Breadcrumb, Service, FAQPage, ItemList …);
  - an unknown slug returns 404.
- **Chrome DevTools emulation:**
  - `scrollWidth == innerWidth` at 320 and 390 px on all 11 pages checked;
  - screenshots of `/mumbai/car-rental` at 1440 and 390 px, with reduced
    motion on.
- **Not verified:** Lighthouse/PageSpeed, real devices, a screen-reader pass,
  and Google's Rich Results Test (it needs a public URL).

---

## 2026-12-01 — Landing page redesign ("Night Route") with the generated graphics

**Scope:**
- **Changed:** the home page (`/`) only. It is a new server-rendered page in
  `components/landing/`.
- **Unchanged:** the route and service detail pages, the 404 page and the
  admin panel. The old `components/HomePage.tsx` and its sections are kept
  for now but no longer rendered (`LAND-04`).

**Threat model:** the page is static and makes no new network calls.
- **Booking form:** the one new input. It runs client-side only and opens
  `wa.me` with the trip text, just as the old modal did. No data reaches this
  server.
  - Abuse case: script injection through form text → React escapes it, and
    `whatsappHref` percent-encodes the message.
  - Abuse case: an open redirect → the destination is the admin-managed
    WhatsApp number, never user input.
- **Third parties:** none. No tracker, no font CDN, no map embed (the Maps
  link is a plain outbound link). A browser check showed requests only to
  `localhost`.
- **DPDP:** a notice under the submit button says what happens to the
  details. The Privacy Notice page and consent capture are still `DPDP-01`.

### Added
- `app/night-route.css`, imported by `app/globals.css` (public entry point
  only). It holds the theme tokens and utilities (lane dashes, checker,
  plate, headlight, scene masks), the GymYard motion (rise, kenburns,
  parallax, punch-in, peek-up, pop-up, jump + dot burst, two-frame loops,
  road runner) and the pinned showcase, finale and book finale.
  - Renamed to avoid collisions with the old components: `.reveal` →
    `.rise-in`, `.pop-in` → `.pop-up`.
  - `--color-accent-scene` is `#FDB204`, sampled from the corners of the
    yellow CTA artwork.
- `lib/fonts.ts`: the GymYard Inter and Archivo (wdth 125) trimmed WOFF2 files
  plus the 1 KB ₹ faces, copied to `assets/fonts/`. They load only on the
  home page.
- `components/landing/`:
  - `hero`: art-directed LCP still with explicit per-breakpoint preloads.
    The booking card rides the hero edge so it never covers the art.
  - `booking-widget`: four tabs; validation for Indian mobile numbers,
    future dates, return date and passengers; errors linked with
    `aria-describedby`; minimum heights so switching tabs causes no CLS.
  - `showcase`: a pinned "Book in one message" section with an HTML WhatsApp
    chat mockup.
  - `finales`: "ANY TRIP. / ANY HOUR." and "READY WHEN / YOU ARE." on the
    yellow stage.
  - `chrome`: header, `<details>` mobile menu, a fixed mobile
    Call/WhatsApp/Book bar, and a footer with the polishing loop.
  - `scene`, `motion`, `content`, `icon`, `landing-page`.
- Copy uses only catalog facts (`data/*.ts`) and owner-confirmed facts (own
  white fleet). There are no ratings, customer counts, client names or
  "verified drivers".
- Graphics: the owner's 34 generated images were imported by
  `design/tools/import_graphics.py`.
  - Raw files went to `design/raw-scenes/`, `design/raw-cutouts/` and
    `design/reference/` under the prompt-pack names.
  - Web files: 19 scenes as `assets/scenes/*.webp` (≤ 1920 px, q86) and 12
    cutouts keyed from magenta by `design/tools/make_cutout.py` (copied from
    the GymYard kit) into `assets/cutouts/*.webp`.
  - The approved mascot sheet is `design/reference/mascot-sheet.png`.

### Changed
- `app/page.tsx` renders `components/landing/landing-page.tsx`.
- `next.config.ts`:
  - `images.deviceSizes` trimmed to `[640…1920]`, since no source is wider;
  - `distDir` from `NEXT_DIST_DIR`, so verify builds go to `.next-verify/`
    and never overwrite a running `next dev`.
- `.gitignore` and `eslint.config.mjs` now ignore `.next-verify/`.
- `docs/design/GRAPHICS_PROMPTS.md`:
  - the mascot description now matches the approved sheet (ball on the cap,
    white shirt and black tie);
  - the roof dome is removed from every car prompt, because the owner's
    cars have no roof sign.
- `docs/design/THEME.md`: marked approved, with the same mascot and roof
  corrections.

### Performance (local production build, headless Chrome)
Throttling: 390 × 844, 4× CPU, 1.6 Mbps / 150 ms, median of the runs.

| Step | Median LCP | CLS |
| :--- | :--- | :--- |
| First build | 2.70 s (5 runs) | 0 |
| + explicit hero preloads, lazy logo, no blur placeholders | 2.50 s (5 runs) | 0 |
| + `content-visibility: auto` below the fold | **2.05 s (7 runs)** | **0** |

- The LCP element is the hero `<img>`. TTFB is about 150 ms locally.
- HTML is 68 KB gzip. There are about 1,170 DOM nodes.
- Initial JS is 189 KB gzip. That is over the 170 KB budget, but identical
  on the old route pages, so it is the framework and shared chunks rather
  than this page. The booking widget chunk is 15 KB (`PERF-01`).
- This is not a Lighthouse score. A PageSpeed run on staging is still
  owner-todo 2026-11-16 #9.

### Verification
- `pnpm typecheck` ✅ · `pnpm lint` ✅ · `NEXT_DIST_DIR=.next-verify pnpm build`
  ✅ (55/55 pages).
- Screenshots, scrolling viewport by viewport:
  - widths checked: 1440 × 900, 390 × 844 and 320 × 640;
  - reduced motion: everything visible, no pinning;
  - `scrollWidth == innerWidth` at every width;
  - no console errors;
  - pinned showcase, finale and book finale checked mid-scroll.
- Fixed during review:
  - the booking card covered the mascot on phones;
  - the yellow scene cut through "READY WHEN";
  - the footer loop was positioned at the page's left edge.
- Not verified: real-device testing, Lighthouse/PageSpeed, screen-reader
  pass.

---

## 2026-12-01 — Logo prompts (wordmark + mascot + device mark)

**Scope:** documentation only. No page, component, asset, schema or dependency
change. The site keeps using the current logo.

**Threat model:** none. Prompt text only, with no personal data, processor,
endpoint or script.

### Added

- `docs/design/GRAPHICS_PROMPTS.md`, new section **L. Logo**:
  - L1 is the main horizontal combination mark: a yellow squircle/pin badge,
    a flat mascot bust from the approved mascot sheet, and the lowercase
    "taxiyaa" wordmark whose i-dot is the yellow ball from the mascot's cap;
  - L2 (reverse on night ink), L3 (stacked) and L4 (mark only) are edits of
    the approved L1;
  - notes on spelling checks, redrawing the final as a vector, and getting
    a trademark search before the design is adopted.
- The "AI से नहीं बनेंगी" table and the checklist now mention section L.

---

## 2026-11-30 — "Night Route" design theme, graphics prompts, brand identity kit

**Scope:** documentation + static brand images. No page, component, schema or
dependency change. The site renders exactly as before.

**Threat model:** static images and docs only. No new personal data, processor,
endpoint or script. The owner photo prompts (S15, S16, C9) are flagged as
needing the owner's consent.

### Added — design

- `docs/design/THEME.md`, the "Night Route" theme:
  - concept: Mumbai before dawn, taxi yellow, the logo's yellow dot as the
    signature device;
  - colour tokens with measured WCAG contrast (yellow `#FBB402` on ink
    10.8 : 1; yellow on white 1.8 : 1, so it is banned as text on light);
  - type (GymYard's Archivo wide + Inter + Hind), CSS-only motifs (dot ping,
    lane dashes, plate badge, checker strip), components and imagery rules;
  - a map of every GymYardHQ section and animation to a Taxiyaa section;
  - the proposed mascot.
- `docs/design/GRAPHICS_PROMPTS.md`: Hindi instructions + English prompts.
  - M0 is the mascot character sheet, made first.
  - S1–S21 are scenes (hero desktop/mobile, 4 trip types, 4 fleet tiles,
    3 steps, safety, owner × mascot, corporate, FAQ, flat-yellow finale,
    legal, contact).
  - C1–C9 are magenta-background cutouts, including the two-frame loops
    (wave, polish, map, road-runner cab).
  - It ends with a checklist.

### Added — brand identity kit (`brand-identity-kit` skill)

- Masters copied to `docs/brand/source/`:
  - `taxiyaa-logo.png` (from `public/taxiyaa-logo-dark.webp`);
  - `taxiyaa-mark.png`: the "t" + dot keyed out of the existing app icon's
    black tile, with the white "t" recoloured to the logo's black `#101110`;
  - reference copies of the light logo and the app icon.
- `split: "none"` in `docs/brand/brand.config.json`. The auto split had cut
  the last "a" off as if it were a symbol. Those wrong files from the first
  run were deleted: `taxiyaa-wordmark*`, `taxiyaa-logo-stacked*` and
  `taxiyaa-tm-wordmark-*`.
- Generated (pass 1): `public/brand/{logo,mark,icons,seo,social,store}/`,
  `public/brand/brand.json`, `docs/brand/{BRAND.md,preview.png,trademark/}`.
- Pass 2: the generator always puts the colour mark on the icon tile, so on the
  `#0B0C10` tile the black "t" vanished. The dark-tile files (icons/,
  store app/play/adaptive icons, social avatars, web-story logo, ico/icon/
  apple-icon) were regenerated in the scratchpad from the white-"t" app icon
  and copied over. The sizes are identical, so `brand.json` stays valid. The
  notification icon is kept from pass 1, because pass 2 knocked the "t" out to
  an outline.
- **Not wired in:** the convention files were parked in
  `public/brand/app-convention/` and `app/favicon.ico` was restored from git
  (`BRAND-02`). `app/opengraph-image.tsx` is kept, so no OG card changes.

### Changed

- `docs/LANDING_REDESIGN.md` → v0.2: Q2 answered (dark theme, GymYard
  motion, business first), and §4 points to `THEME.md` §7.
- `docs/GRAPHICS_PROMPT_PACK.md` and `docs/DESIGN_SPECIFICATION.md` now have
  superseded banners.
- `docs/known-gaps.md`:
  - `BRAND-01`: no vector master;
  - `BRAND-02`: brand files not wired in;
  - `BRAND-03`: the kit's OG card is light.
- `docs/owner-todo.md`: new dated section covering theme and mascot
  approval, graphics, the owner photo, vector logo, and social, store and
  trademark uploads.

### Verification

- The generator reported palette `#101110` (dark) + `#FBB402` (accent) at
  100 % coverage.
- `docs/brand/preview.png` was reviewed, plus a contact sheet of icon, favicon
  32, maskable 512, app icon 1024, avatar, notification, both marks, reverse
  logo and OG card. The dark-tile icons now match the original favicon (white
  "t", yellow dot).
- `git status` shows no change under `app/` from this task (favicon
  restored). No build was run because no code changed.

---

## 2026-11-30 — Domain model, landing redesign brief, PRD v0.3

**Scope:** documentation only. No code, schema or dependency change.

### Added

- `docs/DOMAIN_MODEL.md` covers every business object of the fleet-operator
  system:
  - supply: supplier (own = id 1), vehicle class, vehicle + documents,
    driver + documents, vehicle↔driver assignment, maintenance;
  - demand: customer, corporate account, enquiry, quote, booking, duty,
    duty slip, duty expense;
  - money: sell rate card, supplier buy rate, invoice, payment, driver cash
    ledger, supplier ledger and payouts.
  It also defines state machines, 10 invariants, a role permission matrix,
  fraud controls and a reference-only mapping to the Laravel tables.
- `docs/LANDING_REDESIGN.md` is the brief for the home page redesign (the
  first piece of work). It contains:
  - an audit of the current page (P1–P10);
  - goals and performance budgets;
  - a proposed 11-section structure, down from 19;
  - booking widget requirements;
  - the DPDP minimum for launch;
  - technical rules, the process and acceptance criteria;
  - 10 owner questions.

### Changed

- `docs/PRD.md` → v0.3: D6 (the owner confirmed the supplier model, a
  default driver per vehicle and sell + cost per duty) and D7 (landing
  redesign first, as new Phase L).
- `docs/DESIGN_SPECIFICATION.md`: a "superseded" banner at the top. The body
  is unchanged.
- `docs/known-gaps.md`:
  - `LAND-01` 🔴: ten big-company client names shown without evidence;
  - `LAND-02` 🟠: other unsourced claims.
- `docs/owner-todo.md`: new dated section with the questions that block the
  landing page.

---

## 2026-11-30 — PRD v0.2: fleet operator now, vendors later

**Scope:** documentation only.

### Changed

- `docs/PRD.md` rewritten as v0.2 after the owner described the business.
  Taxiyaa owns vehicles (Dzire, Innova Crysta, Fortuner, Tempo Travellers),
  takes bookings and sends its own vehicles, and wants outside vendors to
  supply vehicles later (decisions D4, D5).
- Added:
  - the **supplier model**: the own fleet is supplier #1, so vendors later
    need no redesign;
  - a module map (M1–M17) of what a travel agency / fleet operator needs;
  - the booking lifecycle, fare-engine structure, dispatch rules and vendor
    model;
  - new phases 0–6;
  - 13 open questions.
- Vendors moved from non-goals to Phase 5.
- Law, tax and permit points are marked "verify" for a lawyer or CA. They are
  not stated as facts.

---

## 2026-11-30 — Product Requirements Document (draft v0.1)

**Scope:** documentation only. No code, schema or dependency change.

### Added

- `docs/PRD.md`: the first PRD for the website, admin panel and Flutter app.
  It covers the decisions log, current as-built state, personas, six phases
  (DPDP foundation → enquiry capture → catalog in admin → booking lifecycle
  → payments/accounts → mobile), requirement IDs with acceptance criteria,
  NFRs, the pricing rules still to confirm, metrics, risks and open questions
  for the owner.

### Decided

- **D1:** the owner confirmed in chat that the Next.js app + `/admin` is the
  main system for now. The Laravel tables in the shared database stay
  untouched until the owner decides what happens to them (PRD Q2).

### Noted

- `DESIGN_SPECIFICATION.md` describes a pan-India aggregator with stats
  ("1L+ riders", "350+ / 200+ cities") and Delhi/Bangalore routes. The live
  catalog is Mumbai-based. This is raised as PRD Q3, and the spec has not
  been edited.

### Verification

- Not applicable (docs only). Catalog counts (12 services, 12 routes) were
  taken from `data/servicesData.ts` / `data/routesData.ts`.

---

## 2026-11-17 — Admin panel: auth, platform settings, DB-backed contact details

**Scope:** Next.js web app at repo root. Adds a MySQL-backed admin panel at
`/admin` (email + password sign-in) and moves the site's contact details and
branding out of `data/siteConfig.ts` and into a database the owner can edit.
Layout and interaction model are a port of the AstroGaon admin shell
(`apps/weblaravel/resources/js/Layouts/AuthenticatedLayout.jsx`). Flutter app
untouched.

### Added — dependencies

- **shadcn/ui, all 61 components** (`npx shadcn@latest add --all`) into
  `components/ui/`, on the new-york style with CSS variables. Pulled in
  `radix-ui`, `@base-ui/react`, `cn`, `cmdk`, `vaul`, `recharts`, `date-fns`,
  `embla-carousel-react`, `input-otp`, `react-day-picker`,
  `react-resizable-panels`.
- `drizzle-orm` + `mysql2` (+ `drizzle-kit`, `tsx`, `dotenv` as dev deps) —
  MySQL access and versioned migrations.
- `zod`, `react-hook-form`, `@hookform/resolvers` — one validation schema shared
  by the form and the Server Action.
- `@hugeicons/react` + `@hugeicons/core-free-icons` — every icon the admin panel
  itself draws (project icon rule). See "Known gaps" for the lucide situation.
- `next-themes`, `sonner`, `tw-animate-css`, `clsx`, `tailwind-merge`,
  `class-variance-authority`.

### Added — database

- `lib/db/schema.ts` + `drizzle/0000_admin_panel_init.sql` — five tables:
  - `admin_users` — UNIQUE email, scrypt hash, role enum, `is_active`,
    `failed_login_count`, `locked_until`.
  - `admin_sessions` — UNIQUE `token_hash`, FK `ON DELETE CASCADE`, absolute and
    idle expiry, `revoked_at`.
  - `admin_login_attempts` — sliding-window throttle ledger, indexed on
    `(identifier, attempted_at)`.
  - `platform_settings` — one JSON row per settings group, keyed by name.
  - `admin_audit_logs` — append-only trail, indexed on `(action, created_at)`.
- `drizzle.config.ts` — `strict: true` and `verbose: true`, so no schema change
  runs unseen. Scripts: `db:generate`, `db:migrate`, `db:status`.
- `.env.example` — documents `DB_*`, `DATABASE_URL` (production), `AUTH_SECRET`,
  `APP_ORIGIN`, `UPLOAD_DIR`.

### Added — authentication

- `lib/auth/crypto.ts` — scrypt at OWASP parameters (N = 2^16, r = 8, p = 1,
  ~64 MB per hash), peppered with `AUTH_SECRET` via HMAC so a stolen database
  alone cannot be cracked offline. `fakeVerifyDelay()` burns comparable CPU on an
  unknown email, closing the timing side channel that would otherwise enumerate
  admin addresses.
- `lib/auth/session.ts` — opaque `<sessionId>.<secret>` cookie; only an HMAC of
  the secret is stored, so a database leak cannot be replayed as a login. Cookie
  is `__Host-` prefixed (Secure, path `/`, no Domain — a compromised sibling
  subdomain cannot overwrite it), `httpOnly`, `SameSite=Lax`. Every check runs
  against the database, so a revoked session or a deactivated account takes
  effect on the next request instead of when a JWT expires. 8 h absolute / 1 h
  idle lifetime, `last_seen_at` touched at most every 5 min.
- `lib/auth/throttle.ts` — three independent brakes: 20 failures per IP and 8 per
  email in a 15-minute window, plus a persistent 10-failure account lockout for
  30 minutes. Applied as an atomic increment followed by a conditional,
  idempotent `UPDATE` inside one transaction, so concurrent failures cannot both
  read the same counter and the threshold does not depend on the order the ORM
  emits a `SET` list (see Verification — the single-statement version locked at
  9).
- `lib/auth/guard.ts` — `requireAdmin()` (deny by default, optional role) and
  `assertSameOrigin()`, a second explicit CSRF layer on top of Next's own Server
  Action origin check: it fails closed on a missing `Origin` and checks
  `Sec-Fetch-Site`.
- `lib/audit.ts` — records logins, failures, blocks, logouts, password changes
  and settings writes. Stores hashed IPs and changed field *names*; never a
  password, token, raw IP or setting value.
- `scripts/create-admin.mts` + `scripts/load-env.mts` (`pnpm admin:create`) — there is no sign-up route
  anywhere, by design; the first account is created from a shell. Reads the
  password with echo off (never an argv), enforces the 12-character policy, and
  `--reset-password` revokes every session for that account.

### Added — admin panel

- `app/admin/admin.css` — a **separate Tailwind entry point** with
  `source(none)` plus explicit `@source`, imported only by
  `app/admin/layout.tsx`. Next links it on `/admin/*` only, so the shadcn
  utilities never reach a marketing page, and the shadcn tokens cannot collide
  with the public site's `--background` / `--foreground`.
- `components/admin/admin-shell.tsx` — the AstroGaon shell: 56 px / 224 px
  collapsible dark sidebar with section dividers, collapsible groups and
  tooltips when collapsed; topbar with page title, role subtitle, date, theme
  toggle and account menu; grouped bottom bar on mobile; footer with version.
  Sidebar collapse is persisted through `useSyncExternalStore`, and group/drawer
  open state is *derived* from the route rather than synced in an effect, so the
  file is clean under the React Compiler rules.
- `app/admin/login/` — sign-in via `useActionState`, works without JavaScript.
  Every rejection returns one generic message, so the form cannot distinguish
  unknown / wrong-password / disabled / locked.
- `app/admin/(panel)/settings/contact/` — **multiple phone numbers** (add and
  remove, each with label, display form, E.164 form and schema.org contact
  type), **multiple WhatsApp numbers**, support and bookings email, and the
  registered address with coordinates and an optional Maps link.
- `app/admin/(panel)/settings/branding/` — logo (dark and light variants),
  favicon, Apple touch icon, theme and brand colours, with live previews.
- `app/admin/(panel)/account/` — change own password (re-authenticates with the
  current one, then revokes every other session) and list active sessions.
- `app/admin/(panel)/activity/` — read-only audit trail, super admin only, with
  no edit or delete affordance at all.

### Added — uploads

- `lib/media/store.ts` + `app/api/media/branding/[filename]/route.ts` — uploads
  land **outside** `public/`, under `UPLOAD_DIR`. The server picks the extension
  and `Content-Type` from a fixed allow-list, checks the magic bytes against the
  declared type, writes a random 32-hex filename at mode `0640`, and serves it
  with `nosniff`. **SVG is refused**: an SVG is an XML document that can carry
  `<script>`, so serving one from our own origin would be a stored-XSS
  primitive. 512 KB cap, enforced against the real byte length rather than
  `File.size`.

### Changed — public site now reads the database

- `lib/settings/{schema,defaults,service,links}.ts` — one service owns reading
  and writing settings. Reads are validated on the way out as well as in, so a
  hand-edited row cannot push an unexpected shape into a page. It **fails open
  to `data/siteConfig.ts`**, deliberately: these are public business details, and
  a database blip must not blank the contact section of a live site. (The
  opposite of the fail-closed rule for auth and feature flags, which gate
  capability rather than presentation.)
- `app/layout.tsx` — `metadata` becomes `generateMetadata`; icons and the JSON-LD
  `telephone`, `email`, `address`, `geo`, `contactPoint` and `logo` now come from
  the database, so the markup Google reads can never drift from what the page
  shows. `export const revalidate = 3600` puts the public tree on ISR, and the
  settings action calls `revalidatePath("/", "layout")` so a save is live at once
  without making any page render per request.
- `components/{Footer,ContactLocations,FloatingWhatsApp,AboutSection}.tsx` and
  `app/{not-found,routes/[slug]/RouteDetail,services/[slug]/ServiceDetail}.tsx` —
  server components, reading settings directly.
- `components/SiteSettings.tsx` + `SiteSettingsProvider.tsx` — loads the settings
  once per page and shares them across the client boundary, so `Navbar`, `Hero`
  and `BookingModal` stop carrying hard-coded numbers without a prop chain.
- **Fifteen hard-coded phone numbers removed** from `Navbar` (x3),
  `RouteDetail` (x2), `ServiceDetail` (x2), `AboutSection`, `BookingModal` (x3),
  `Footer` (x2) and `ContactLocations` (x2). Two of them were *wrong*: the "Call
  Hotline: +91 88085 27577" labels on both detail pages sat on an `href` that
  dialled 63927 67985.
- `app/globals.css` — `@source not` for `components/ui`, `components/admin` and
  `app/admin`, so the public stylesheet stops paying for the panel.
- `next.config.ts` — baseline security headers on every response (`nosniff`,
  `X-Frame-Options: DENY`, `Referrer-Policy`, `Permissions-Policy`, COOP, HSTS)
  and a CSP for the public tree. `serverExternalPackages: ["mysql2"]`.
- `proxy.ts` (new; Next 16 renamed Middleware to Proxy) — per-request nonce CSP
  for `/admin`, `no-store`, `X-Robots-Tag: noindex`, and an **optimistic**
  redirect of signed-out visitors. The redirect only checks that a cookie
  exists; it is a UX shortcut and never the authorisation boundary.
- `eslint.config.mjs` — React Compiler rules relaxed for `components/ui/**` and
  `hooks/use-mobile.ts` only. Those files are regenerated by the shadcn CLI, so
  fixing upstream's `Math.random()` and effect-sync violations in place would not
  survive an update. None of the three affected components is used by the panel.

### Threat model

Assets: admin credentials and sessions; the public contact details (changing a
phone number to an attacker's redirects every customer call); uploaded branding;
the audit trail. Actors: an unauthenticated internet visitor, a scripted
credential-stuffing bot, a logged-in `admin` reaching for super-admin screens, a
borrowed logged-in browser, and a third-party page trying to drive our Server
Actions.

| Abuse case | Defence | Layer that stops it |
|---|---|---|
| Brute-force / credential stuffing | per-IP and per-email window, account lockout, scrypt cost | enforce |
| Enumerating which emails are admins | one generic failure message plus `fakeVerifyDelay()` | prevent |
| Stolen database replayed as a login | only an HMAC of the session secret is stored | prevent |
| Session fixation, sibling-subdomain cookie overwrite | `__Host-` prefix, fresh session issued on sign-in | prevent |
| Cookie still valid after a password change | `revokeAllSessionsForUser()` on change and on CLI reset | prevent |
| Cross-site POST to a Server Action | Next's origin check **plus** `assertSameOrigin()` | prevent |
| `?next=//evil.example` open redirect | `safeRedirectTarget()` allows only internal `/admin…` paths | prevent |
| Plain admin opening a super-admin page | `requireAdmin({ role })` re-checked in the page, not just hidden in the nav | enforce |
| Server Action called directly, bypassing the layout | every action calls `requireAdmin()` itself | enforce |
| Stored XSS via an uploaded "logo" | raster allow-list, magic-byte check, SVG refused, `nosniff`, stored outside `public/` | prevent |
| Path traversal on the media route | only a 32-hex name with an allow-listed extension ever reaches `path.join` | prevent |
| Logo pointed at an off-site URL (visitor IP leak) | `assetPath` accepts site-relative paths only | prevent |
| Injected script via a settings value | Zod allow-list on write *and* read; all output through React escaping | prevent |
| Admin panel cached by a CDN or shared proxy | `no-store` and `private` set in the proxy | prevent |
| Panel framed for clickjacking | `frame-ancestors 'none'` plus `X-Frame-Options: DENY` | prevent |
| Who changed the live phone number? | `admin_audit_logs`, append-only, with the changed field names | detect |
| Session and attempt tables growing unbounded | opportunistic prune on sign-in | recover |

Deliberately **not** done in this change, and therefore not claimed: MFA for
admins, a password-reset-by-email flow, CI security gates, and a pentest of the
sign-in flow. All four are logged in `docs/known-gaps.md`; MFA for admins in
particular is a High-tier item under the project security rules and is the top
follow-up.

### Verification

Static gates:

| Check | Command | Result |
|---|---|---|
| Type check | `npx tsc --noEmit` | PASS — clean |
| Lint | `npx eslint .` | PASS — 0 errors, 0 warnings |
| Dependency audit | `pnpm audit --prod` | **15 advisories (3 critical, 4 high) — all in `next` and its transitives, none in the packages added here.** Pre-existing; logged as `ADMIN-14` and not fixed in this change, because a framework bump needs its own verification. |
| Cold production build | `rm -rf .next tsconfig.tsbuildinfo && npx next build` | PASS — 55/55 static entries; public routes ISR 1 h, `/admin/*` dynamic, proxy registered |
| Public CSS does not carry the panel | byte count and class grep over `.next/static/chunks/*.css` | PASS — 129,933 to **44,738 bytes** (-66 %); 0 occurrences of `admin-surface` / `bg-sidebar-accent` in the public bundle, 0 of `btn-nova-neon` in the admin bundle |

Database, against the **local** MySQL 8.0.43 on `127.0.0.1:3306`, database
`taxiyaa` (environment confirmed by `CURRENT_USER()`, `@@hostname` and the
absence of `DATABASE_URL` before anything was run):

| Check | Result |
|---|---|
| Schema backup taken first | PASS — `storage/backups/taxiyaa-schema-before-admin-panel.sql`, 18 tables, schema only |
| Migration audited for destructive statements | PASS — 5 `CREATE TABLE`, 3 FK `ALTER`, 5 `CREATE INDEX`, **0** `DROP` / `TRUNCATE` / `DELETE` |
| `npx drizzle-kit migrate` | PASS — 18 to 24 tables; the pre-existing Laravel tables were untouched (`users` still 5 rows) |
| `pnpm admin:create` | PASS — account created, password read with echo off |

Behaviour, 46 checks against the live database and the running dev server:

| Area | Checks | Result |
|---|---|---|
| Password hashing | correct password verifies; wrong, empty and malformed-hash all rejected; the stored value is a salted scrypt string, never the plaintext; the same password hashes to two different values | 8/8 PASS |
| Keyed digests | deterministic, input-sensitive, 64 hex chars; `safeEqual` rejects a length mismatch | 5/5 PASS |
| Throttle and lockout | fresh attempt allowed; blocked after 8 failures on one email; 9 failures leaves the account open; the 10th locks it; a success clears both | 5/5 PASS (see the bug below) |
| Settings validation | valid payload parses; coordinates coerce string to number; an **empty** latitude is rejected rather than silently becoming `0`; non-E.164 phone, 5-digit PIN, zero phones and a bad email all rejected; an off-site logo URL, a `javascript:` path, `..` traversal and a non-hex colour all rejected | 13/13 PASS |
| Settings round-trip | valid payload saves with the actor id; invalid payload returns per-field issues; latitude is stored as a number; a hand-corrupted row falls back to the defaults instead of reaching a page | 5/5 PASS |
| Upload allow-list | real PNG accepted, stored under a random 32-hex name, read back with a fixed content type; **SVG refused**; HTML disguised as a PNG refused on magic bytes; a RIFF that is not WEBP refused; an over-size file refused; `../../../../etc/passwd` and a non-hex name both resolve to nothing | 10/10 PASS |

End-to-end over HTTP against `next dev`:

| Check | Result |
|---|---|
| `GET /admin` with no cookie | PASS — 307 to `/admin/login`, with `?next=` preserved for a deeper path |
| Security headers on `/admin/login` | PASS — nonce CSP, `x-robots-tag: noindex, nofollow, noarchive`, `nosniff`, `X-Frame-Options: DENY`, HSTS |
| Public page headers | PASS — its own CSP, and **no** `x-robots-tag` |
| Sign-in with a wrong password | PASS — 200, the generic "credentials are not valid", **no** session cookie issued |
| Sign-in with the correct password | PASS — 303, `__Host-taxiyaa_admin_session` with `Secure`, `HttpOnly`, `Path=/`, `Max-Age=28800` |
| Authenticated `/admin` and `/admin/settings/contact` | PASS — both render |
| A plain `admin` requesting the super-admin-only `/admin/activity` | PASS — bounced to the dashboard; the link is also absent from its sidebar (0 occurrences in the HTML) |
| Cross-origin POST to the login action (`Origin: https://evil.example`) | PASS — rejected, no session cookie issued |
| A settings change reaching the public site | PASS — after one save, the marker number appears in the homepage copy, in 12 `tel:` links, in the `wa.me` link, in the JSON-LD `telephone` / `email` / `streetAddress` / `postalCode`, and on the route detail page and the 404 page. **0** occurrences of the previous hard-coded number anywhere. |

**One real bug was found and fixed by this run.** `registerAccountFailure()`
originally incremented the counter and computed `locked_until` from
`failed_login_count + 1` in a single `SET` list. Whether the `CASE` sees the pre-
or post-increment value depends on the order the ORM emits the assignments, and
in practice it saw the post-increment one — so accounts locked at 9 failures,
not 10. It is now two conditional statements in a transaction, which does not
depend on assignment order at all. The verification suite went 45/46 to 46/46.

**Not verified, and why:** Lighthouse and Core Web Vitals numbers need a deployed
URL, as the previous entry notes. The panel has not been exercised in a real
browser at 320 px, so the responsive behaviour of the shell is reasoned from the
AstroGaon original rather than observed. The verification account and every row
it produced were deleted afterwards — `admin_users`, `platform_settings` and
`admin_audit_logs` are all back to 0 rows, so the first real account is still to
be created (`docs/owner-todo.md`).

### Known gaps opened or left open

See `docs/known-gaps.md` (new file) for the full list with severities. The
material ones: 🔴 `ADMIN-14` — 15 open Next.js advisories, 3 critical, needing
`next >= 16.4.5`; 🔴 no MFA for admins; 🔴 no password-reset flow; 🟠 no CI
security gates and no tests; 🟠 `ADMIN-12` — the database also holds an 18-table
Laravel schema for the same business, so which store is authoritative is now an
open question; 🟠 OG images still read `siteConfig` rather than the database;
🟠 the DPDP-compliance foundation is still absent from the public site; 🟡
`lucide-react` remains alongside Hugeicons.

Owner-only follow-ups are listed in `docs/owner-todo.md` under 2026-11-17.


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
