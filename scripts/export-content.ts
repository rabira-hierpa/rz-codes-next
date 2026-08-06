/**
 * Content export — NOT YET IMPLEMENTED.
 *
 * Exists so `bun run export:content` fails with a useful message rather than a
 * missing-module stack trace.
 *
 * Why this matters more than it looks: today all site content lives in JSON in
 * git — diffable, reviewable, restorable to any commit. After the port it lives
 * only in a Neon database whose free-tier history window is measured in days,
 * and DNS rollback rolls back *serving*, not content.
 *
 * When implemented, this dumps every collection and global to
 * content-backup/*.json, runs nightly from a scheduled GitHub Action that
 * commits the result, and becomes the seed's canonical input so
 * scripts/seed-data/ cannot go stale. Restore is `bun run seed --from
 * content-backup`.
 */

console.error(`
export:content: not implemented yet.

  cause: there are no collections or globals to export yet.

  fix:   implement after the collections land. Until then, the only copy of the
         site's content is scripts/seed-data/ — which is still accurate, because
         nothing has been edited in /admin yet.
`)
process.exit(1)
