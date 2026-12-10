import { getPayload } from 'payload'
import config from '@payload-config'

import { proof } from '@/content/landing'
import type { LogoTreatment } from '@/components/landing/LogoWall'

/**
 * Data the landing page reads from Payload. Copy and curation live in
 * src/content/landing.ts; only the company logos come from the CMS, so a logo
 * changed in /admin (companies collection) shows up here too.
 *
 * If the database is unreachable the proof strip is left out rather than
 * failing the whole page.
 */
export async function getLandingLogos(): Promise<LogoTreatment[]> {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'companies',
      where: { name: { in: proof.logos.map((logo) => logo.company) } },
      limit: proof.logos.length,
      depth: 0,
      overrideAccess: false,
    })
    const logoUrlByName = new Map(docs.map((doc) => [doc.name, doc.logoUrl || null]))

    return proof.logos.flatMap((logo) => {
      const src = logoUrlByName.get(logo.company)
      if (!src) return []
      return [
        {
          alt: logo.alt,
          src,
          width: logo.width,
          height: logo.height,
          canvas: logo.canvas,
          className: 'className' in logo ? logo.className : undefined,
        },
      ]
    })
  } catch (error) {
    console.error('[landing] could not load company logos', error)
    return []
  }
}
