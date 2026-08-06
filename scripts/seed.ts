/**
 * Seeds Payload from scripts/seed-data/.
 *
 * Run with `bun run seed` (which is `payload run scripts/seed.ts`, so the config
 * and .env are already loaded).
 *
 * Flags:
 *   --update    overwrite existing rows. OFF by default, so re-running can never
 *               revert an edit made in /admin.
 *   --fresh     delete all rows in the seeded collections first. Guarded on the
 *               DATABASE_URI *host*, not NODE_ENV.
 *   --dry-run   report what would happen; write nothing.
 *
 * See scripts/seed-data/README.md for why each normalization below exists.
 */

import { getPayload } from 'payload'
import config from '@payload-config'
import { readFileSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import readline from 'node:readline/promises'

import { getDesignCategory, designCategoryOrder, titleFromImageUrl } from '../src/lib/design-categories'

const here = path.dirname(fileURLToPath(import.meta.url))
const dataDir = path.join(here, 'seed-data')

const args = process.argv.slice(2)
const UPDATE = args.includes('--update')
const FRESH = args.includes('--fresh')
const DRY = args.includes('--dry-run')

const read = <T,>(file: string): T => JSON.parse(readFileSync(path.join(dataDir, file), 'utf8'))
const list = (arr: unknown): { value: string }[] =>
  Array.isArray(arr) ? arr.filter(Boolean).map((value) => ({ value: String(value) })) : []

type Stats = { created: number; updated: number; skipped: number }
const stats: Record<string, Stats> = {}
const bump = (c: string, k: keyof Stats) => {
  stats[c] ??= { created: 0, updated: 0, skipped: 0 }
  stats[c][k]++
}

const SEEDED_COLLECTIONS = [
  'apps',
  'projects',
  'designs',
  'companies',
  'work-experience',
  'expertise',
] as const

async function main() {
  const payload = await getPayload({ config })

  // --- destructive guard -----------------------------------------------------
  // NODE_ENV is 'development' on a laptop regardless of which database
  // DATABASE_URI points at. Guarding on it would let a pasted production URI
  // wipe the live site. Guard on the host instead.
  if (FRESH) {
    const uri = process.env.DATABASE_URI ?? ''
    let host = ''
    try {
      host = new URL(uri).hostname
    } catch {
      throw new Error(`--fresh: DATABASE_URI is not a valid URL: ${uri}`)
    }
    const localHosts = ['localhost', '127.0.0.1', '::1', 'db', 'postgres']
    if (!localHosts.includes(host)) {
      const dbName = new URL(uri).pathname.replace(/^\//, '')
      console.log(`\n\x1b[31m--fresh targets a NON-LOCAL database: ${host}/${dbName}\x1b[0m`)
      const counts = await Promise.all(
        SEEDED_COLLECTIONS.map(async (c) => `${c}=${(await payload.count({ collection: c })).totalDocs}`),
      )
      console.log(`Current row counts: ${counts.join(', ')}`)
      const rl = readline.createInterface({ input: process.stdin, output: process.stdout })
      const answer = await rl.question(`Type the database name (${dbName}) to confirm deletion: `)
      rl.close()
      if (answer.trim() !== dbName) {
        console.log('Aborted — nothing was deleted.')
        process.exit(1)
      }
    }
    if (!DRY) {
      for (const collection of SEEDED_COLLECTIONS) {
        await payload.delete({ collection, where: {}, overrideAccess: true })
      }
      console.log('--fresh: cleared seeded collections')
    }
  }

  // --- first admin user ------------------------------------------------------
  // Non-interactive, so `bun run setup` stays one command and CI can run
  // Playwright without filling in a browser form.
  const { totalDocs: userCount } = await payload.count({ collection: 'users' })
  if (userCount === 0) {
    const email = process.env.SEED_ADMIN_EMAIL
    const password = process.env.SEED_ADMIN_PASSWORD
    if (email && password) {
      if (!DRY) await payload.create({ collection: 'users', data: { email, password } })
      console.log(`  users: created admin ${email}`)
    } else {
      console.log(
        '  users: no admin created — set SEED_ADMIN_EMAIL and SEED_ADMIN_PASSWORD in .env, or use /admin/create-first-user',
      )
    }
  }

  /**
   * Upsert on a natural key. Create-only unless --update, so a re-run cannot
   * silently revert ordering or copy changes made in /admin.
   *
   * `_status: 'published'` is explicit and required: drafts are enabled, so
   * Local API creates default to draft while the front end reads published —
   * the seed would report success and every page would render empty.
   */
  async function upsert(collection: string, key: string, value: string, data: Record<string, unknown>) {
    const existing = await payload.find({
      collection,
      where: { [key]: { equals: value } },
      limit: 1,
      depth: 0,
      overrideAccess: true,
    })

    if (existing.totalDocs > 0) {
      if (!UPDATE) return bump(collection, 'skipped')
      if (!DRY) {
        await payload.update({
          collection,
          id: existing.docs[0].id,
          data: { ...data, _status: 'published' },
          overrideAccess: true,
        })
      }
      return bump(collection, 'updated')
    }

    if (!DRY) {
      await payload.create({
        collection,
        data: { ...data, _status: 'published' },
        overrideAccess: true,
      })
    }
    bump(collection, 'created')
  }

  // --- apps ------------------------------------------------------------------
  const apps = read<any[]>('apps.json')
  for (const [i, a] of apps.entries()) {
    await upsert('apps', 'title', a.title, {
      title: a.title,
      description: a.description,
      imageUrl: a.image || undefined,
      demo: a.demo || undefined,
      link: a.link || undefined,
      appType: a.appType === 'location' ? 'location' : 'web',
      // absent on 10 of 19 rows — default it rather than assuming the key exists
      discontinued: a.discontinued === true,
      tags: list(a.tags),
      order: i,
    })
  }

  // --- projects --------------------------------------------------------------
  // projects.json has neither `featured` nor `order`; both are derived here.
  const projects = read<any[]>('projects.json')
  for (const [i, p] of projects.entries()) {
    await upsert('projects', 'title', p.title, {
      title: p.title,
      description: p.description,
      url: p.url || undefined,
      data: p.data || undefined,
      imageUrl: p.img || undefined,
      thumbnailUrl: p.thumbnail || undefined,
      tags: list(p.tags),
      featured: false,
      order: i,
    })
  }

  const featured = read<any[]>('featured-projects.json')
  for (const [i, p] of featured.entries()) {
    await upsert('projects', 'title', p.title, {
      title: p.title,
      description: p.description,
      url: p.demo || undefined,
      imageUrl: p.image || undefined,
      thumbnailUrl: p.image || undefined,
      tags: list(p.technologies),
      featured: true,
      // negative order floats featured projects above the rest
      order: -100 + i,
      featuredDetail: {
        subtitle: p.subtitle,
        longDescription: p.longDescription,
        technologies: list(p.technologies),
        highlights: list(p.highlights),
        github: p.github || undefined,
        thesis: p.thesis || undefined,
        demo: p.demo || undefined,
        type: p.type,
        accent: p.color === 'secondary' ? 'secondary' : 'primary',
      },
    })
  }

  // --- designs ---------------------------------------------------------------
  // Two top-level nodes. Node 0 (`images`) is what renders; node 1
  // (`graphics-designs`) is 41 relative paths to files not in the repo.
  // flatMap over both throws; data[0].images silently drops node 1.
  const designNodes = read<Record<string, string[]>[]>('designs.json')
  const imagesNode = designNodes.find((n) => Array.isArray(n.images))
  if (!imagesNode) throw new Error('designs.json: no node with an `images` array')
  const deadNode = designNodes.find((n) => Array.isArray(n['graphics-designs']))
  if (deadNode) {
    console.log(
      `  designs: skipping the dead 'graphics-designs' node (${deadNode['graphics-designs'].length} relative paths to files not in the repo)`,
    )
  }

  for (const [i, url] of imagesNode.images.entries()) {
    const category = getDesignCategory(url)
    await upsert('designs', 'imageUrl', url, {
      imageUrl: url,
      title: titleFromImageUrl(url),
      category,
      categoryOrder: designCategoryOrder(category),
      order: i,
    })
  }

  // --- companies -------------------------------------------------------------
  const companies = read<any[]>('about.json')
  for (const [i, c] of companies.entries()) {
    // Med Innovations has `ulr` instead of `url` in the source data.
    const url = c.url ?? c.ulr ?? null
    await upsert('companies', 'name', c.name, {
      name: c.name,
      logoUrl: c.logo || undefined,
      url: url || undefined,
      order: i,
    })
  }

  // --- work experience -------------------------------------------------------
  const roles = read<any[]>('work-experience.json')
  for (const r of roles) {
    await upsert('work-experience', 'role', `${r.role}__${r.company}__${r.period}`, {
      role: r.role,
      company: r.company,
      location: r.location,
      period: r.period,
      type: r.type,
      description: r.description,
      achievements: list(r.achievements),
      order: r.order,
    }).catch(async () => {
      // role alone is not unique (two "Senior Software Engineer" entries at
      // Excellerent), so fall back to a composite match.
      const existing = await payload.find({
        collection: 'work-experience',
        where: {
          and: [
            { role: { equals: r.role } },
            { company: { equals: r.company } },
            { period: { equals: r.period } },
          ],
        },
        limit: 1,
        overrideAccess: true,
      })
      if (existing.totalDocs === 0 && !DRY) {
        await payload.create({
          collection: 'work-experience',
          data: {
            role: r.role,
            company: r.company,
            location: r.location,
            period: r.period,
            type: r.type,
            description: r.description,
            achievements: list(r.achievements),
            order: r.order,
            _status: 'published',
          },
          overrideAccess: true,
        })
        bump('work-experience', 'created')
      } else {
        bump('work-experience', 'skipped')
      }
    })
  }

  // --- expertise -------------------------------------------------------------
  const expertise = read<any[]>('expertise.json')
  for (const e of expertise) {
    await upsert('expertise', 'title', e.title, {
      title: e.title,
      description: e.description,
      iconKey: e.iconKey,
      accent: e.accent,
      order: e.order,
    })
  }

  // --- report ----------------------------------------------------------------
  console.log(`\n${DRY ? 'DRY RUN — nothing written' : 'Seed complete'}\n`)
  console.log('  collection        created  updated  skipped')
  console.log('  ' + '-'.repeat(44))
  for (const [c, s] of Object.entries(stats)) {
    console.log(`  ${c.padEnd(18)}${String(s.created).padStart(5)}${String(s.updated).padStart(9)}${String(s.skipped).padStart(9)}`)
  }
  if (!UPDATE && Object.values(stats).some((s) => s.skipped > 0)) {
    console.log('\n  Rows already present were left untouched. Use --update to overwrite them.')
  }
  console.log('')
  process.exit(0)
}

main().catch((err) => {
  console.error('\nseed failed:', err)
  process.exit(1)
})
