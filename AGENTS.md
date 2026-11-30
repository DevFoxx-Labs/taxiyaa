<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Taxiyaa project rules

**`docs/PROJECT_RULES.md` is the project's rules file — read it before writing
code.** It covers the stack, the Hugeicons-only icon rule, security, database
safety, Core Web Vitals, DPDP compliance and the build/record workflow.

Also read, for the area you are touching:

- `changes/CHANGELOG.md` — newest first, never rewritten.
- `docs/known-gaps.md` — what is missing or weaker than it should be.
- `docs/owner-todo.md` — blocked on the business owner; never tick an item off
  without their explicit confirmation.

Two things that catch people out in this repo:

1. **The admin panel has its own Tailwind entry point** (`app/admin/admin.css`,
   with `source(none)`). Never import it outside `app/admin/layout.tsx`, and
   never add admin paths to `app/globals.css` — keeping them apart is what stops
   the public pages from downloading the panel's CSS.
2. **Authorisation is `requireAdmin()` inside every page *and* every Server
   Action.** The redirect in `proxy.ts` only checks that a cookie exists and is
   not a security control.
