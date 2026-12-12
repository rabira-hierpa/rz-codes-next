import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { DesignsHero } from '@/components/sections/DesignsSection/DesignsHero'
import { DesignsPageClient } from '@/components/sections/DesignsSection/DesignsPageClient'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbs } from '@/lib/structured-data'

export const dynamic = 'force-dynamic'

const TITLE = 'Graphic Design Portfolio by Rabra Hierpa | Rz Codes'
const DESCRIPTION =
  'Graphic design portfolio by Rabra Hierpa: posters, banners, flyers, magazines and brand visuals created with Adobe Photoshop and Illustrator.'

type Props = { searchParams: Promise<{ design?: string }> }

/** /designs?design=<id> previews that one design when the link is shared. */
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { design } = await searchParams
  const found = design ? (await getDesigns()).find((d) => d.id === design) : undefined

  if (!found) return pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/designs' })

  const name = found.title || 'Design'
  return pageMetadata({
    title: `${name} | Design by Rabra Hierpa`,
    description: `${found.category ?? 'Graphic design'} by Rabra Hierpa, from the Rz Codes design portfolio.`,
    path: `/designs?design=${found.id}`,
    image: { url: found.imageUrl, alt: name },
  })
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
      id: String(doc.id),
      imageUrl: doc.imageUrl,
      title: doc.title ?? undefined,
      category: doc.category ?? undefined,
    }))
}

export default async function DesignsPage({ searchParams }: Props) {
  const { design } = await searchParams
  const designs = await getDesigns()

  return (
    <div>
      <JsonLd data={breadcrumbs('Designs', '/designs')} />
      <DesignsHero designCount={designs.length} />
      <DesignsPageClient designs={designs} initialDesignId={design} />
    </div>
  )
}
