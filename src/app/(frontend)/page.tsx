import { Hero } from '@/components/sections/Hero/Hero'
import { ExpertiseSection } from '@/components/sections/ExpertiseSection/ExpertiseSection'
import { FeaturedProjectsSection } from '@/components/sections/FeaturedProjectsSection/FeaturedProjectsSection'
import { LatestInsightsSection } from '@/components/sections/LatestInsightsSection/LatestInsightsSection'
import { GISProjectsSection } from '@/components/sections/GISProjectsSection/GISProjectsSection'
import { GraphicsDesignsSection } from '@/components/sections/GraphicsDesignsSection/GraphicsDesignsSection'
import { getHomePageData } from '@/lib/home-data'

export const dynamic = 'force-static'
export const revalidate = 3600

export default async function HomePage() {
  const data = await getHomePageData()

  return (
    <div>
      <Hero {...data.hero} />
      <ExpertiseSection title={data.expertise.title} items={data.expertise.items} />
      <FeaturedProjectsSection apps={data.apps} />
      <LatestInsightsSection {...data.latestInsights} />
      <GISProjectsSection projects={data.projects} />
      <GraphicsDesignsSection designs={data.designs} />
    </div>
  )
}
