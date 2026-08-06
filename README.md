# rz-codes-next

rz-codes.com on Next.js 16 + Payload CMS 3, ported from the Gatsby site at
`../rz-codes.com`. Goal: every page editable from `/admin`, with the look and
interactions identical to the Gatsby build.

## Quick start

```bash
bun install
bun run setup      # .env + PAYLOAD_SECRET + postgres + migrate + seed
bun run dev
```

Then open http://localhost:3000 and create the first admin user at
`/admin/create-first-user`.

If anything is off, run `bun run doctor`. It prints **problem / cause / fix** for
each check and runs automatically before `dev` and `seed`.

## Requirements

| | |
|---|---|
| Node | 20+ (22 LTS pinned in `.nvmrc`) |
| Package manager | **bun** — `bun.lockb` is the only committed lockfile |
| Docker | for local Postgres |

Do not add `package-lock.json` or `pnpm-lock.yaml`. The old Gatsby repo carried
two lockfiles and deploy-time package-manager detection became a coin flip.

## Environment

`.env.example` documents every variable. `bun run setup` copies it and generates
`PAYLOAD_SECRET`.

| Variable | Required | Without it |
|---|---|---|
| `DATABASE_URI` | yes | Postgres adapter connects to `undefined` |
| `PAYLOAD_SECRET` | yes | `buildConfig` throws — admin sessions can't be signed |
| `WPGRAPHQL_URL` | for blog | `/blog` and homepage "Latest Insights" render empty states |
| `BLOB_READ_WRITE_TOKEN` | prod only | falls back to local disk storage, which is what you want locally |
| `REVALIDATE_SECRET` | prod only | `/api/revalidate` (the WordPress publish webhook) is unprotected |
| `SEED_ADMIN_EMAIL` / `_PASSWORD` | for seed | seed can't create the first user non-interactively, so CI can't run |

## Commands

| | |
|---|---|
| `bun run dev` | dev server (runs `doctor` first) |
| `bun run doctor` | preflight checks with problem/cause/fix |
| `bun run db:up` | start Postgres |
| `bun run db:reset` | destroy and rebuild the local database, then migrate + seed |
| `bun run migrate` / `migrate:create` / `migrate:status` | schema migrations |
| `bun run seed` | load `scripts/seed-data/` into the database |
| `bun run export:content` | dump all content to `content-backup/` |
| `bun run generate:types` | regenerate `src/payload-types.ts` |
| `bun run test` | vitest + playwright |
| `bun run test:visual:update` | accept new visual-regression baselines |

Local Postgres runs on host port **55432**, not 5432 — dandii is also Next +
Postgres, so 5432 is usually already taken.

## Database migrations

Development uses Drizzle **push** mode: schema changes sync automatically, no
migration step. Production only ever receives committed migrations:

```bash
bun run migrate:create   # after a schema change
# review the generated SQL, then commit it
```

The deploy command is `bun run ci` (`payload migrate && next build`).

**Never mix push and migrations against the same database.** That is how you get
a production schema no migration file describes.

## Troubleshooting

Searchable by the literal error text.

**`Cannot connect to Postgres at 127.0.0.1:55432`**
Container isn't running. `bun run db:up`. Note `docker compose up -d` returns
*before* Postgres accepts connections — that's what `wait-for-db` is for.

**`@import rules must precede all rules aside from @charset and @layer`**
Something moved the Poppins `@import` in `src/styles/globals.css` below the
`@tailwind` directives. It must be the first rule in the file. Gatsby's PostCSS
tolerated it anywhere; Next + Turbopack enforces the spec.

**A gradient or accent colour renders unstyled, only in production**
A colour value reached the database without a matching entry in
`src/lib/theme-options.ts`. Tailwind cannot scan Postgres, so the class is never
generated. Add it to the shared constant — it feeds both the Payload `select`
options and the Tailwind `safelist`. `tests/safelist.test.ts` guards this.

**`relation "..." does not exist`**
Migrations haven't run. `bun run migrate`.

**`You are not allowed to perform this action.` from `/api/*`**
Expected. Those collections require authentication; log in at `/admin`.

**`/admin` is slow or times out after a long gap (production)**
Neon free-tier compute autosuspends. First request wakes it.

**Images 404 across the site**
Portfolio images are still hot-linked from `blog.rz-codes.com`. That WordPress
install is a hard dependency until the media migration is done.

## Layout

```
docs/CSS-CASCADE-ANALYSIS.md   what the Gatsby site actually renders — read before touching styles
scripts/seed-data/             vendored content + required normalizations
src/lib/theme-options.ts       the one constant feeding Payload selects AND the Tailwind safelist
src/app/(frontend)/            public site
src/app/(payload)/             /admin and /api
```

`docs/CSS-CASCADE-ANALYSIS.md` is not optional reading. Gatsby emitted one merged
stylesheet, so several classes and keyframes resolve to a winner that no single
source file describes. Next scopes CSS per route, which silently changes them.
