/**
 * Site-wide contact details and CTA labels.
 *
 * Kept apart from src/content/landing.ts because client components (Header,
 * ContactForm) import these on every page, and the landing copy should not
 * ride along in their bundles.
 */

/** The canonical origin. Every canonical, sitemap and social URL is built from it. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://rzcodes.com').replace(/\/+$/, '')

export const CONTACT = {
  email: 'rzcodesbiz@gmail.com',
  linkedin: 'https://www.linkedin.com/in/rabira',
  github: 'https://www.github.com/rabira-hierpa',
  calendly: 'https://calendly.com/rzcodes-biz/30min',
  twitter: 'https://twitter.com/rzcodes',
  youtube: 'https://www.youtube.com/@rzcodes',
} as const

/** One label per intent, reused by the header, hero and contact section. */
export const CTA = {
  contact: { label: 'Get in touch', href: '#contact' },
  work: { label: 'See selected work', href: '#work' },
} as const

export const contact = {
  heading: "Let's work together",
  intro: 'Hiring for a senior frontend or GIS role, or planning a mapping product? Tell me about it.',
  callLabel: 'Book a 30-minute call',
  callHint: 'Pick a time on Calendly',
  // work-experience.json order 0 (Abu Dhabi). The UAE stays on UTC+4 all year (no daylight saving).
  location: 'Based in Abu Dhabi, UAE (UTC+4)',
}
