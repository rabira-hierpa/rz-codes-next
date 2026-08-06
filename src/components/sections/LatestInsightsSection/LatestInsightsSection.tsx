import React from 'react'
import Link from 'next/link'
import { Icon } from '@/icons'

export type InsightPost = {
  id: string
  title: string
  excerpt?: string
  uri: string
  date?: string
  tags?: { nodes?: { name: string }[] }
  featuredImage?: {
    node?: {
      altText?: string | null
      sourceUrl?: string | null
    } | null
  } | null
}

export type LatestInsightsSectionProps = {
  title: string
  description: string
  ctaLabel: string
  ctaHref: string
  posts?: InsightPost[]
}

/**
 * LatestInsightsSection Component
 * Displays the latest blog posts. Stub empty state when WP is not wired yet.
 */
export function LatestInsightsSection({
  title,
  description,
  ctaLabel,
  ctaHref,
  posts = [],
}: LatestInsightsSectionProps) {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <div className="text-center mb-16">
          <Link href={ctaHref} className="block group">
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-12 bg-gradient-to-r from-transparent to-primary-600 dark:to-primary-400"></div>
              <Icon
                name="lightbulb"
                className="w-8 h-8 text-primary-600 dark:text-primary-400 group-hover:rotate-180 transition-transform duration-500"
              />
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

        {/* Blog Posts Grid or empty stub */}
        {posts.length === 0 ? (
          <div className="mb-12 text-center py-12 px-6 rounded-lg border border-dashed border-gray-300 dark:border-gray-600 bg-white/50 dark:bg-surface-dark/50">
            <p className="text-gray-600 dark:text-gray-400 text-lg">
              Blog posts will appear here once WordPress is connected.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {posts.map((post) => {
              const plainExcerpt = (post.excerpt ?? '')
                .replace(/<[^>]+>/g, '')
                .substring(0, 120)
                .trim()
              const categoryTag = post.tags?.nodes?.[0]?.name || 'Blog'
              const imageUrl =
                post.featuredImage?.node?.sourceUrl ||
                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 300'%3E%3Crect fill='%23e5e7eb' width='400' height='300'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='sans-serif' font-size='18' fill='%239ca3af'%3ENo Image%3C/text%3E%3C/svg%3E"

              return (
                <Link key={post.id} href={post.uri} className="block group">
                  <article className="bg-white dark:bg-surface-dark rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden flex flex-col h-full border border-gray-100 dark:border-gray-700">
                    <div className="relative h-56 overflow-hidden bg-gray-100 dark:bg-gray-800">
                      <img
                        src={imageUrl}
                        alt={post.featuredImage?.node?.altText || post.title}
                        className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                        loading="lazy"
                      />
                      <div className="absolute top-4 right-4">
                        <span className="px-3 py-1 text-xs font-bold text-white rounded-full shadow-md bg-secondary-500 dark:bg-secondary-600">
                          {categoryTag}
                        </span>
                      </div>
                    </div>
                    <div className="p-6 flex-grow flex flex-col">
                      <h3 className="text-xl font-bold mb-3 text-text-light dark:text-text-dark group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors line-clamp-2">
                        {post.title}
                      </h3>
                      {plainExcerpt && (
                        <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow text-sm leading-relaxed">
                          {plainExcerpt}
                          {plainExcerpt.length >= 120 ? '...' : ''}
                        </p>
                      )}
                      {post.date && (
                        <time className="text-sm text-gray-500 dark:text-gray-500 mt-auto">
                          {post.date}
                        </time>
                      )}
                    </div>
                  </article>
                </Link>
              )
            })}
          </div>
        )}

        {/* View All Posts Button */}
        <div className="flex justify-center">
          <Link
            href={ctaHref}
            className="px-8 py-3 bg-primary-600 hover:bg-primary-700 dark:bg-primary-500 dark:hover:bg-primary-600 text-white font-semibold rounded-lg transition-all duration-300 transform hover:scale-105 shadow-md"
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  )
}
