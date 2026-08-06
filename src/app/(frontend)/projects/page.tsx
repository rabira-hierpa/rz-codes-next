import { getPayload } from 'payload'
import config from '@payload-config'
import { ProjectsHero } from '@/components/sections/ProjectsPageSection/ProjectsHero'
import { FeaturedGISProjects } from '@/components/sections/ProjectsPageSection/FeaturedGISProjects'
import type { FeaturedGISProject } from '@/components/sections/ProjectsPageSection/FeaturedGISProjects'
import { AllGISProjects } from '@/components/sections/ProjectsPageSection/AllGISProjects'
import type { AllGISProject } from '@/components/sections/ProjectsPageSection/AllGISProjects'

export const dynamic = 'force-static'
export const revalidate = 3600

export default async function ProjectsPage() {
  const payload = await getPayload({ config })

  const [featuredResult, projectsResult] = await Promise.all([
    payload.find({
      collection: 'projects',
      where: { featured: { equals: true } },
      sort: 'order',
      limit: 20,
      depth: 0,
      overrideAccess: false,
    }),
    payload.find({
      collection: 'projects',
      where: { featured: { equals: false } },
      sort: 'order',
      limit: 100,
      depth: 0,
      overrideAccess: false,
    }),
  ])

  const featured: FeaturedGISProject[] = featuredResult.docs.map((doc) => {
    const detail = doc.featuredDetail
    return {
      id: doc.id,
      title: doc.title,
      description: doc.description,
      image: doc.imageUrl || doc.thumbnailUrl || '',
      subtitle: detail?.subtitle ?? null,
      technologies: (detail?.technologies ?? [])
        .map((t) => t.value)
        .filter(Boolean) as string[],
      highlights: (detail?.highlights ?? [])
        .map((h) => h.value)
        .filter(Boolean) as string[],
      github: detail?.github ?? null,
      thesis: detail?.thesis ?? null,
      demo: detail?.demo ?? null,
      type: detail?.type ?? null,
      color: detail?.accent ?? 'primary',
    }
  })

  const projects: AllGISProject[] = projectsResult.docs.map((doc) => ({
    id: doc.id,
    title: doc.title,
    description: doc.description,
    img: doc.imageUrl || doc.thumbnailUrl || '',
    url: doc.url || '#',
    data: doc.data ?? null,
    tags: (doc.tags ?? []).map((t) => t.value).filter(Boolean) as string[],
  }))

  return (
    <div className="min-h-screen">
      <ProjectsHero />
      <FeaturedGISProjects featured={featured} />
      <AllGISProjects projects={projects} />
    </div>
  )
}
