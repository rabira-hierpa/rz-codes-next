import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { AboutHero } from '@/components/sections/AboutSection/AboutHero'
import { AboutStory } from '@/components/sections/AboutSection/AboutStory'
import { CompanyShowcase } from '@/components/sections/AboutSection/CompanyShowcase'

export const dynamic = 'force-static'
export const revalidate = 3600

export const metadata: Metadata = {
  title: 'About Me',
  description:
    'About Rabra Hierpa (Rz Codes): full-stack developer and GIS specialist, companies worked with, and how to get in touch.',
}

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
      <AboutHero />
      <AboutStory />
      <CompanyShowcase companies={companies} />
    </div>
  )
}
