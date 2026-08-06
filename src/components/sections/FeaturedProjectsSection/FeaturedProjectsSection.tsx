import React from 'react'
import Link from 'next/link'
import { Icon } from '@/icons'
import { ProjectCard } from './ProjectCard'

export type FeaturedApp = {
  title: string
  description: string
  imageUrl?: string
  image?: string
  demo?: string | null
  link?: string | null
  tags: string[]
  appType?: string
  discontinued?: boolean
}

export type FeaturedProjectsSectionProps = {
  apps: FeaturedApp[]
  title?: string
  description?: string
  ctaLabel?: string
  ctaHref?: string
}

export function FeaturedProjectsSection({
  apps,
  title = 'Featured Projects',
  description = 'Showcase of innovative web and mobile applications built with cutting-edge technologies',
  ctaLabel = 'Explore More',
  ctaHref = '/apps',
}: FeaturedProjectsSectionProps) {
  const featuredProjects = apps.map((app) => ({
    title: app.title,
    description: app.description,
    image: app.imageUrl ?? app.image ?? '',
    tags: app.tags,
    type: app.appType || 'web',
    icon:
      app.appType === 'location' ? (
        <Icon name="mapPin" className="w-6 h-6" />
      ) : (
        <Icon name="browser" className="w-6 h-6" />
      ),
    discontinued: app.discontinued,
  }))

  return (
    <section className="py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <Link href={ctaHref} className="block group">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary-600 dark:to-primary-400"></div>
              <svg
                className="w-8 h-8 text-primary-600 dark:text-primary-400 group-hover:rotate-180 transition-transform duration-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"
                />
              </svg>
              <div className="h-px w-12 bg-gradient-to-l from-transparent to-primary-600 dark:to-primary-400"></div>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold mb-4 text-text-light dark:text-text-dark group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors duration-300">
              {title}
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              {description}
            </p>
          </Link>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {featuredProjects.map((project, index) => (
            <ProjectCard key={index} index={index} {...project} />
          ))}
        </div>

        {/* Explore More Button */}
        <div className="flex justify-center mt-12">
          <Link
            href={ctaHref}
            className="px-8 py-3 bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md hover:shadow-xl"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}
