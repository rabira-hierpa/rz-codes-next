import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { AppsHero } from '@/components/sections/AppsSection/AppsHero'
import { AppsPageClient } from '@/components/sections/AppsSection/AppsPageClient'
import type { AppsPageApp } from '@/components/sections/AppsSection/AppsPageClient'
import { JsonLd } from '@/components/seo/JsonLd'
import { SITE_URL } from '@/content/site'
import { pageMetadata, slugify } from '@/lib/seo'
import { breadcrumbs } from '@/lib/structured-data'

export const dynamic = 'force-dynamic'

const TITLE = 'Web and Mobile Apps by Rabra Hierpa | Maps and SaaS'
const DESCRIPTION =
  'Web, mobile and location-based apps built by Rabra Hierpa, with live demos, source code and tech stacks: Dandii, Nightshift, Nota and more.'

type Props = { searchParams: Promise<{ app?: string }> }

async function findApps() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'apps',
    sort: 'order',
    limit: 100,
    depth: 0,
    overrideAccess: false,
  })
  return result.docs
}

/** /apps?app=<slug> previews that one app when the link is shared. */
export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const { app } = await searchParams
  const doc = app ? (await findApps()).find((d) => slugify(d.title) === app) : undefined

  if (!doc) return pageMetadata({ title: TITLE, description: DESCRIPTION, path: '/apps' })

  return pageMetadata({
    title: `${doc.title} | Rz Codes`,
    description: doc.description.slice(0, 200),
    path: `/apps?app=${app}`,
    image: doc.imageUrl ? { url: doc.imageUrl, alt: `${doc.title} screenshot` } : undefined,
  })
}

export default async function AppsPage() {
  const apps: AppsPageApp[] = (await findApps()).map((doc) => ({
    title: doc.title,
    description: doc.description,
    imageUrl: doc.imageUrl ?? undefined,
    demo: doc.demo ?? undefined,
    link: doc.link ?? undefined,
    tags: (doc.tags ?? []).map((t) => t.value).filter(Boolean) as string[],
    appType: doc.appType,
    discontinued: doc.discontinued ?? false,
  }))

  const stats = {
    total: apps.length,
    location: apps.filter((a) => a.appType === 'location').length,
    web: apps.filter((a) => a.appType === 'web').length,
    technologies: new Set(apps.flatMap((a) => a.tags)).size,
  }

  return (
    <div className="min-h-screen">
      <JsonLd data={breadcrumbs('Apps', '/apps')} />
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'ItemList',
          itemListElement: apps.map((app, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: app.title,
            url: `${SITE_URL}/apps?app=${slugify(app.title)}`,
          })),
        }}
      />
      <AppsHero stats={stats} />
      <AppsPageClient apps={apps} />
    </div>
  )
}
