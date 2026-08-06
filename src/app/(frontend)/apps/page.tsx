import { getPayload } from 'payload'
import config from '@payload-config'
import { AppsHero } from '@/components/sections/AppsSection/AppsHero'
import { AppsPageClient } from '@/components/sections/AppsSection/AppsPageClient'
import type { AppsPageApp } from '@/components/sections/AppsSection/AppsPageClient'

export const dynamic = 'force-static'
export const revalidate = 3600

export default async function AppsPage() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'apps',
    sort: 'order',
    limit: 100,
    depth: 0,
    overrideAccess: false,
  })

  const apps: AppsPageApp[] = result.docs.map((doc) => ({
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
      <AppsHero stats={stats} />
      <AppsPageClient apps={apps} />
    </div>
  )
}
