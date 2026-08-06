/**
 * SINGLE SOURCE OF TRUTH for every Tailwind class that is stored as *content*
 * rather than written in source.
 *
 * WHY THIS FILE EXISTS
 * --------------------
 * In the Gatsby site these class strings lived inside `.js` files (Hero.js's
 * skill pills, ExpertiseSection.js's card accents, FeaturedGISProjects.js's
 * `color` field), so Tailwind's content scanner saw them and generated the CSS.
 *
 * In this app those values come out of Postgres. Tailwind cannot scan a
 * database, so it will NOT generate them — the gradients and accents silently
 * disappear in production with no error and no build warning.
 *
 * Two things therefore MUST stay in lockstep, and both import from here:
 *   1. The Payload `select` field options  (src/collections/*, src/globals/*)
 *   2. `tailwind.config.ts` -> `safelist`
 *
 * Adding an option in Payload without adding it here means the class is never
 * compiled. `tests/safelist.test.ts` asserts every value below appears in the
 * built stylesheet — keep that test green.
 *
 * NEVER let any of these be a free-text field.
 */

/** Skill-pill gradients — from `skills[].color` in the Gatsby Hero.js */
export const SKILL_GRADIENTS = [
  { label: 'Blue → Cyan', value: 'from-blue-400 to-cyan-400' },
  { label: 'Green → Emerald', value: 'from-green-400 to-emerald-400' },
  { label: 'Purple → Pink', value: 'from-purple-400 to-pink-400' },
  { label: 'Yellow → Orange', value: 'from-yellow-400 to-orange-400' },
  { label: 'Indigo → Blue', value: 'from-indigo-400 to-blue-400' },
  { label: 'Teal → Green', value: 'from-teal-400 to-green-400' },
  { label: 'Red → Rose', value: 'from-red-400 to-rose-400' },
  { label: 'Blue → Indigo (deep)', value: 'from-blue-500 to-indigo-600' },
] as const

/**
 * Accent colours for expertise cards and featured-project cards.
 * `text` is what ExpertiseCard applies; `primary`/`secondary` were the bare
 * tokens FeaturedGISProjects.js used.
 *
 * NOTE `yellow` is Tailwind's built-in yellow scale, NOT the project's
 * `secondary` scale. ExpertiseSection.js used `text-yellow-600
 * dark:text-yellow-400` for the GIS card. They render differently — do not
 * "tidy" this into `secondary`.
 */
export const ACCENTS = [
  { label: 'Primary (red)', value: 'primary', text: 'text-primary-600 dark:text-primary-400' },
  { label: 'Secondary (project yellow)', value: 'secondary', text: 'text-secondary-600 dark:text-secondary-400' },
  { label: 'Yellow (Tailwind)', value: 'yellow', text: 'text-yellow-600 dark:text-yellow-400' },
] as const

export type SkillGradient = (typeof SKILL_GRADIENTS)[number]['value']
export type Accent = (typeof ACCENTS)[number]['value']

/** Payload `select` option shape */
export const skillGradientOptions = SKILL_GRADIENTS.map(({ label, value }) => ({ label, value }))
export const accentOptions = ACCENTS.map(({ label, value }) => ({ label, value }))

/** Resolve an accent token to its Tailwind classes. */
export const accentToClasses = (value: Accent): string =>
  ACCENTS.find((a) => a.value === value)?.text ?? ACCENTS[0].text

/**
 * Every class string above, flattened. `tailwind.config.ts` spreads this into
 * `safelist`. Gradient values are space-separated pairs, so split them.
 */
export const TAILWIND_SAFELIST: string[] = [
  ...SKILL_GRADIENTS.flatMap(({ value }) => value.split(' ')),
  ...ACCENTS.flatMap(({ text }) => text.split(' ')),
]
