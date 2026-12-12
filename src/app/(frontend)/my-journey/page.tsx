import type { Metadata } from 'next'
import { getPayload } from 'payload'
import config from '@payload-config'
import { WorkExperience } from '@/components/sections/AboutSection/WorkExperience'
import { JsonLd } from '@/components/seo/JsonLd'
import { pageMetadata } from '@/lib/seo'
import { breadcrumbs } from '@/lib/structured-data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = pageMetadata({
  title: 'Career Journey: Software and GIS Since 2017 | Rabra Hierpa',
  description:
    'Career timeline of Rabra Hierpa, from junior software engineer to full-stack developer and GIS specialist, across teams and continents since 2017.',
  path: '/my-journey',
})

async function getWorkExperience() {
  const payload = await getPayload({ config })
  const result = await payload.find({
    collection: 'work-experience',
    sort: 'order',
    limit: 100,
    depth: 0,
    overrideAccess: false,
  })

  return result.docs.map((doc) => ({
    role: doc.role,
    company: doc.company,
    location: doc.location ?? undefined,
    period: doc.period ?? undefined,
    type: doc.type ?? undefined,
    description: doc.description ?? undefined,
    achievements: (doc.achievements ?? [])
      .map((a) => a.value)
      .filter((v): v is string => Boolean(v)),
    order: doc.order ?? 0,
  }))
}

export default async function MyJourneyPage() {
  const roles = await getWorkExperience()

  return (
    <div className="min-h-screen">
      <JsonLd data={breadcrumbs('My Journey', '/my-journey')} />
      {/* Hero Section */}
      <section className="py-20 px-6 md:px-12 lg:px-20 bg-gradient-to-br from-primary-50 to-secondary-50 dark:from-gray-900 dark:to-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6 text-text-light dark:text-text-dark">
            My{' '}
            <span className="text-primary-600 dark:text-primary-400">Journey</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
            From junior software engineer to and full stack developer and GIS
            specialist - a story of continuous growth, learning, and impact
            across continents
          </p>
          <div className="flex flex-wrap justify-center gap-6 mt-8">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                10+
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">Roles</div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
              <div className="text-3xl font-bold text-secondary-600 dark:text-secondary-400">
                15+
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Companies
              </div>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-md">
              <div className="text-3xl font-bold text-primary-600 dark:text-primary-400">
                4
              </div>
              <div className="text-sm text-gray-600 dark:text-gray-400">
                Countries
              </div>
            </div>
          </div>
        </div>
      </section>

      <WorkExperience roles={roles} />
    </div>
  )
}
