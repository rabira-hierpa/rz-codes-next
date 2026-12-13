import type { Metadata } from 'next'

import { SITE_URL } from '@/content/site'
import { canOptimize } from '@/lib/images'

export const SITE_NAME = 'Rz Codes'
export const TWITTER_HANDLE = '@rzcodes'

/** A generated 1200x630 preview card, served by src/app/og/route.tsx. */
export const cardImage = (title: string, subtitle: string) =>
  `/og?${new URLSearchParams({ title, subtitle })}`

export const slugify = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/**
 * Canonical, Open Graph and Twitter tags for one page. Next replaces nested
 * objects rather than merging them, so every page needs the complete set.
 */
export function pageMetadata({
  title,
  description,
  path,
  image,
  type = 'website',
}: {
  title: string
  description: string
  path: string
  /** Defaults to a generated card carrying the page title. */
  image?: { url: string; alt: string }
  type?: 'website' | 'profile'
}): Metadata {
  // Originals run to several MB, more than some apps will fetch for a preview.
  const shared =
    image && canOptimize(image.url)
      ? { ...image, url: `/_next/image?url=${encodeURIComponent(image.url)}&w=1200&q=75` }
      : image
  const card = shared ?? { url: cardImage(title.split(' | ')[0], description), alt: title }
  const images = [image ? card : { ...card, width: 1200, height: 630 }]

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type,
      title,
      description,
      url: new URL(path, SITE_URL).toString(),
      siteName: SITE_NAME,
      locale: 'en_US',
      images,
    },
    twitter: {
      card: 'summary_large_image',
      site: TWITTER_HANDLE,
      creator: TWITTER_HANDLE,
      title,
      description,
      images,
    },
  }
}
