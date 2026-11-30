# Change log

Newest first. One entry per task. Entries are never rewritten once recorded.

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
