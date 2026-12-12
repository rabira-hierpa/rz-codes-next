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
import { meta } from '@/content/landing'
import { pageMetadata } from '@/lib/seo'
import { getLandingLogos, getLatestBlogPosts, getTopStarredRepos } from '@/lib/landing-data'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = pageMetadata({
  title: meta.title,
  description: meta.description,
  path: '/',
  type: 'profile',
})

export default async function HomePage() {
  const [logos, posts, repos] = await Promise.all([
    getLandingLogos(),
    getLatestBlogPosts(3),
    getTopStarredRepos(4),
  ])

  return (
    <div className="font-geist text-neutral-900 dark:text-neutral-100">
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
