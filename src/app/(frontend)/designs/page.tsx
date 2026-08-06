import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { DesignsHero } from '@/components/sections/DesignsSection/DesignsHero'
import { DesignsPageClient } from '@/components/sections/DesignsSection/DesignsPageClient'

export const dynamic = 'force-static'
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'Graphic Designs | Portfolio Showcase',
  description:
    'Graphic design portfolio: posters, banners, flyers, magazines, and brand visuals created with Adobe Photoshop and Illustrator.',
}

async function getDesigns() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'designs',
    sort: 'order',
    limit: 200,
    depth: 0,
    overrideAccess: false,
  })

  return result.docs
    .filter((doc) => Boolean(doc.imageUrl))
    .map((doc) => ({
      imageUrl: doc.imageUrl,
      title: doc.title ?? undefined,
      category: doc.category ?? undefined,
    }))
}

export default async function DesignsPage() {
  const designs = await getDesigns()

  return (
    <div>
      <DesignsHero designCount={designs.length} />
      <DesignsPageClient designs={designs} />
    </div>
  )
}
