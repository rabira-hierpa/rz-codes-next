import type { Metadata } from 'next'
import React from 'react'

import '@/components/landing/landing.css'
import { Experience } from '@/components/landing/Experience'
import { Hero } from '@/components/landing/Hero'
import { LatestBlogs } from '@/components/landing/LatestBlogs'
import { ProofStrip } from '@/components/landing/ProofStrip'
import { SelectedWork } from '@/components/landing/SelectedWork'
import { Skills } from '@/components/landing/Skills'
import { TopRepos } from '@/components/landing/TopRepos'
import { CONTACT, SITE_URL, experience, hero, meta } from '@/content/landing'
import { getLandingLogos, getLatestBlogPosts, getTopStarredRepos } from '@/lib/landing-data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  openGraph: {
    type: 'profile',
    title: meta.title,
    description: meta.description,
    url: SITE_URL,
    siteName: 'Rz Codes',
  },
  twitter: {
    card: 'summary',
    title: meta.title,
    description: meta.description,
  },
}

/** schema.org Person, so search engines can tie the profiles and the role together. */
const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: hero.name,
  jobTitle: hero.role,
  url: SITE_URL,
  sameAs: [CONTACT.linkedin, CONTACT.github, CONTACT.twitter, CONTACT.youtube],
  alumniOf: { '@type': 'CollegeOrUniversity', name: experience.education.org },
  knowsAbout: [
    'TypeScript',
    'React',
    'Next.js',
    'Node.js',
    'PostgreSQL',
    'Mapbox',
    'Deck.gl',
    'Kepler.gl',
    'Web mapping',
    'ArcGIS',
    'Python',
  ],
  address: { '@type': 'PostalAddress', addressLocality: 'Abu Dhabi', addressCountry: 'AE' },
}

export default async function HomePage() {
  const [logos, posts, repos] = await Promise.all([
    getLandingLogos(),
    getLatestBlogPosts(3),
    getTopStarredRepos(4),
  ])

  return (
    <div className="font-geist text-neutral-900 dark:text-neutral-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, '\\u003c') }}
      />
      <Hero />
      <ProofStrip logos={logos} />
      <SelectedWork />
      <LatestBlogs posts={posts} />
      <TopRepos repos={repos} />
      <Skills />
      <Experience />
    </div>
  )
}
