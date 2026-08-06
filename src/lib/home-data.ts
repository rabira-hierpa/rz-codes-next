import { readFileSync } from 'node:fs'
import path from 'node:path'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { HeroProps } from '@/components/sections/Hero/Hero'

type HomePageJson = {
  hero: {
    greeting: string
    name: string
    typewriterPhrases: string[]
    typewriterPauseMs?: number
    typewriterSpeed?: number
    description: string
    skills: { name: string; gradient: string }[]
    ctas: { label: string; href: string; style: 'gradient' | 'outline' }[]
    stats: { label: string; value: string }[]
  }
  carouselRotationMs?: number
  panels: HeroProps['panels']
  sections: {
    expertise: { title: string }
    latestInsights: {
      title: string
      description: string
      ctaLabel: string
      ctaHref: string
    }
  }
}

function readHomePageJson(): HomePageJson {
  const file = path.join(process.cwd(), 'scripts/seed-data/home-page.json')
  return JSON.parse(readFileSync(file, 'utf8')) as HomePageJson
}

/**
 * Homepage data for the static landing page.
 *
 * Hero copy still comes from vendored JSON until the `homePage` Payload global
 * exists. Collections (expertise, apps, projects, designs) come from Local API.
 */
export async function getHomePageData() {
  const home = readHomePageJson()
  const payload = await getPayload({ config })

  const [expertise, apps, projects, designs] = await Promise.all([
    payload.find({
      collection: 'expertise',
      sort: 'order',
      limit: 10,
      depth: 0,
      overrideAccess: false,
    }),
    payload.find({
      collection: 'apps',
      sort: 'order',
      limit: 3,
      depth: 0,
      overrideAccess: false,
    }),
    payload.find({
      collection: 'projects',
      sort: 'order',
      limit: 3,
      depth: 0,
      overrideAccess: false,
    }),
    payload.find({
      collection: 'designs',
      sort: 'order',
      limit: 6,
      depth: 0,
      overrideAccess: false,
    }),
  ])

  const hero: HeroProps = {
    greeting: home.hero.greeting,
    name: home.hero.name,
    typewriterPhrases: home.hero.typewriterPhrases,
    typewriterPauseMs: home.hero.typewriterPauseMs,
    typewriterSpeed: home.hero.typewriterSpeed,
    description: home.hero.description,
    skills: home.hero.skills,
    ctas: home.hero.ctas.map((c) => ({
      ...c,
      style: c.style === 'outline' ? 'outline' : 'gradient',
    })),
    stats: home.hero.stats,
    carouselRotationMs: home.carouselRotationMs,
    panels: home.panels,
  }

  return {
    hero,
    expertise: {
      title: home.sections.expertise.title,
      items: expertise.docs.map((doc) => ({
        title: doc.title,
        description: doc.description,
        iconKey: doc.iconKey,
        accent: doc.accent,
      })),
    },
    apps: apps.docs.map((doc) => ({
      title: doc.title,
      description: doc.description,
      imageUrl: doc.imageUrl ?? undefined,
      demo: doc.demo ?? undefined,
      link: doc.link ?? undefined,
      tags: (doc.tags ?? []).map((t) => t.value).filter(Boolean) as string[],
      appType: doc.appType,
      discontinued: doc.discontinued ?? false,
    })),
    projects: projects.docs.map((doc) => ({
      id: doc.id,
      title: doc.title,
      description: doc.description,
      img: doc.imageUrl || doc.thumbnailUrl || '',
      url: doc.url || '#',
      data: doc.data ?? undefined,
      tags: (doc.tags ?? []).map((t) => t.value).filter(Boolean) as string[],
    })),
    designs: designs.docs.map((doc) => doc.imageUrl).filter(Boolean) as string[],
    latestInsights: {
      title: home.sections.latestInsights.title,
      description: home.sections.latestInsights.description,
      ctaLabel: home.sections.latestInsights.ctaLabel,
      ctaHref: home.sections.latestInsights.ctaHref,
      posts: [] as [],
    },
  }
}
