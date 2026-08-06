/**
 * Content export — NOT YET IMPLEMENTED (E9 from eng review).
 *
 * Collections exist; this still needs to dump them to content-backup/*.json
 * and become the seed `--from` input. Until then, `scripts/seed-data/` is the
 * only durable copy of site content.
 */

console.error(`
export:content: not implemented yet.

  cause: dump/restore for the 8 collections (and future globals) is not written.

  fix:   implement per the approved plan (Eng E9). Until then rely on
         scripts/seed-data/ and avoid treating Neon as the only backup.
`)
process.exit(1)
