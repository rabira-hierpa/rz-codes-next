import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { AboutHero } from '@/components/sections/AboutSection/AboutHero'
import { AboutStory } from '@/components/sections/AboutSection/AboutStory'
import { CompanyShowcase } from '@/components/sections/AboutSection/CompanyShowcase'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbs } from '@/lib/structured-data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = pageMetadata({
  title: 'About Rabra Hierpa | Software Engineer and GIS Developer',
  description:
    'About Rabra Hierpa: full-stack developer and GIS specialist since 2017, the companies and organizations worked with, and how to get in touch.',
  path: '/about',
  type: 'profile',
})

async function getCompanies() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'companies',
    sort: 'order',
    limit: 100,
    depth: 0,
    overrideAccess: false,
  })

  return result.docs.map((doc) => ({
    name: doc.name,
    logoUrl: doc.logoUrl ?? undefined,
    url: doc.url ?? undefined,
  }))
}

export default async function AboutPage() {
  const companies = await getCompanies()

  return (
    <div className="min-h-screen">
      <JsonLd data={breadcrumbs('About', '/about')} />
      <AboutHero />
      <AboutStory />
      <CompanyShowcase companies={companies} />
    </div>
  )
}
