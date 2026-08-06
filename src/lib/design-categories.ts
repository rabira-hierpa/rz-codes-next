/**
 * Ported verbatim from rz-codes.com/src/pages/designs.js `getDesignCategory`.
 *
 * On the Gatsby site the /designs page structure was an *emergent property of
 * filenames*: seven <h2> sections whose order came from the insertion order of a
 * `reduce` over the image array. Postgres has no implicit ordering, so the
 * category is computed once at seed time and stored, along with an explicit
 * order.
 *
 * Keep the match order identical — `movie` must be checked with `poster`, and
 * `tri-fold` with `brochure`, or images land in different sections than they do
 * today.
 */

export const DESIGN_CATEGORIES = [
  'Posters',
  'Magazines',
  'Banners',
  'Flyers',
  'Brochures',
  'Beauty & Fashion',
  'Other Designs',
] as const

export type DesignCategory = (typeof DESIGN_CATEGORIES)[number]

export const designCategoryOptions = DESIGN_CATEGORIES.map((c) => ({ label: c, value: c }))

/** Category order on the page. Index into DESIGN_CATEGORIES. */
export const designCategoryOrder = (category: string): number => {
  const i = DESIGN_CATEGORIES.indexOf(category as DesignCategory)
  return i === -1 ? DESIGN_CATEGORIES.length : i
}

export function getDesignCategory(url: string): DesignCategory {
  const filename = (url.split('/').pop() ?? '').toLowerCase()

  if (filename.includes('poster') || filename.includes('movie')) return 'Posters'
  if (filename.includes('magazine') || filename.includes('mag')) return 'Magazines'
  if (
    filename.includes('banner') ||
    filename.includes('rollup') ||
    filename.includes('roll-up')
  )
    return 'Banners'
  if (filename.includes('flyer')) return 'Flyers'
  if (filename.includes('brochure') || filename.includes('tri-fold')) return 'Brochures'
  if (filename.includes('salon') || filename.includes('beauty')) return 'Beauty & Fashion'
  return 'Other Designs'
}

/**
 * Designs have no title in the source data — only a URL. Without this, Payload's
 * list view falls back to document IDs and shows 50 rows of UUIDs.
 */
export function titleFromImageUrl(url: string): string {
  const filename = (url.split('/').pop() ?? '').replace(/\.(jpe?g|png|webp|gif)$/i, '')
  return (
    decodeURIComponent(filename)
      .replace(/-scaled$/i, '')
      .replace(/[-_]+/g, ' ')
      .replace(/\s+/g, ' ')
      .trim() || 'Untitled design'
  )
}
