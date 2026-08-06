# Seed data

Canonical input for `bun run seed`. **Vendored on purpose** — never point the seed at a sibling
repo path. The Gatsby repo it came from is decommissioned 30 days after cutover, and a default
of `../rz-codes.com/src/data` is wrong on every clone that isn't the original author's laptop.

Once the site is live, `bun run export:content` overwrites these files nightly from the
database (committed by CI), so they stay the real restore point rather than a frozen snapshot.

## Provenance

| File | From | Rows |
|---|---|---|
| `apps.json` | `rz-codes.com/src/data/apps.json` verbatim | 19 |
| `projects.json` | `rz-codes.com/src/data/projects.json` verbatim | 21 |
| `designs.json` | `rz-codes.com/src/data/designs.json` verbatim | see below |
| `about.json` | `rz-codes.com/src/data/about.json` verbatim | 12 |
| `work-experience.json` | extracted from `AboutSection/WorkExperience.js` | 10 |
| `expertise.json` | extracted from `ExpertiseSection/ExpertiseSection.js` | 2 |

`landing.json` was **not** copied — it is a dead stub (`[{"name":"photo-1"}]`) referenced by
nothing.

## Normalizations the seed must apply

These are known defects in the source data. Each needs a test so a re-import can't reintroduce
them.

1. **`designs.json` has two top-level nodes.**
   - Node 0, key `images`: **50** absolute `blog.rz-codes.com` URLs. This is what the site
     renders. **Seed this one.**
   - Node 1, key `graphics-designs`: **41** relative `../images/graphics-works/…` paths pointing
     at files that are not in the repository. **Dead — do not seed.**
   - `data.flatMap(n => n.images)` throws on node 1. `data[0].images` silently drops 41 records.
     Address node 0 explicitly by key.

2. **Designs have no natural key** — no title, no id. Upsert on the **image URL**, or a second
   seed run inserts 50 duplicates. Also derive a human-readable `title` from the filename in a
   `beforeChange` hook, or Payload's list view falls back to document IDs and shows 50 UUIDs.

3. **Design categories are derived from filenames.** Port `getDesignCategory()` from
   `rz-codes.com/src/pages/designs.js` and run it **at seed time**, writing `category` plus an
   explicit `categoryOrder`. On the Gatsby site the seven `<h2>` sections and their order were an
   emergent property of a `reduce` over the array; Postgres has no implicit ordering. Get this
   wrong and the page collapses into one 50-tile "Other Designs" block, or the sections shuffle
   on every deploy. Constrain `category` to a `select` of the seven known values.

4. **`projects.json` has no `featured` and no `order` key.** Derive `order` from array index.
   Set `featured: true` only on the two entries extracted from `FeaturedGISProjects.js`. Every
   homepage `limit: 3` query needs an explicit `sort` or the featured cards shuffle between
   requests.

5. **`about.json` — Med Innovations has `"ulr": null`** instead of `url`. Normalize the typo in
   code, not by hand-editing the file.

6. **`discontinued` is absent on 10 of the 19 apps.** Default it to `false`; do not assume the
   key exists.

7. **`work-experience.json` entry 5 (`GIS Research Analyst`)** had `"period": "2024 "` with a
   trailing space in the source. Trimmed here.

## Seed behaviour these files depend on

- **`_status: 'published'` must be set explicitly.** Drafts are enabled, so Local API creates
  default to draft while the front end reads published — the seed would report success, `/admin`
  would show every row, and every page would render its empty state.
- **Create-only by default**, `--update` opt-in. Re-running the seed must not revert ordering or
  copy changes made in `/admin`. Note that a row-count idempotency test *passes* while this
  happens; assert on a per-row content hash instead.
- **`--fresh` guards on the `DATABASE_URI` host**, not `NODE_ENV`. `NODE_ENV` is `development`
  on a laptop regardless of which database the URI points at.
