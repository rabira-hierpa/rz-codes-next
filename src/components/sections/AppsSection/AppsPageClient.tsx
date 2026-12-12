'use client'

import React, { useState } from 'react'
import { Icon } from '@/icons'
import { AppCard } from './AppCard'

export type AppsPageApp = {
  title: string
  description: string
  imageUrl?: string
  demo?: string | null
  link?: string | null
  tags: string[]
  appType: 'location' | 'web' | string
  discontinued?: boolean
}

export type AppsPageClientProps = {
  apps: AppsPageApp[]
}

type FilterKey = 'all' | 'location' | 'web'

/**
 * Client body for /apps: filter tabs (all / location / web) and the apps grid.
 */
export function AppsPageClient({ apps }: AppsPageClientProps) {
  const [filter, setFilter] = useState<FilterKey>('all')

  const stats = {
    total: apps.length,
    location: apps.filter((a) => a.appType === 'location').length,
    web: apps.filter((a) => a.appType === 'web').length,
    technologies: new Set(apps.flatMap((a) => a.tags)).size,
  }

  const filteredApps = apps.filter((app) => {
    if (filter === 'all') return true
    if (filter === 'location') return app.appType === 'location'
    if (filter === 'web') return app.appType === 'web'
    return true
  })

  return (
    <section className="py-12 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Filter Tabs */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-surface-light dark:bg-surface-dark rounded-lg p-2 shadow-lg border border-gray-200 dark:border-gray-700">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${
                filter === 'all'
                  ? 'bg-primary-600 dark:bg-primary-500 text-white shadow-md transform scale-105'
                  : 'text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400'
              }`}
            >
              All Apps ({stats.total})
            </button>
            <button
              type="button"
              onClick={() => setFilter('location')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
                filter === 'location'
                  ? 'bg-yellow-500 dark:bg-yellow-400 text-white shadow-md transform scale-105'
                  : 'text-gray-600 dark:text-gray-400 hover:text-yellow-600 dark:hover:text-yellow-400'
              }`}
            >
              <Icon name="mapPin" className="w-5 h-5" />
              Location ({stats.location})
            </button>
            <button
              type="button"
              onClick={() => setFilter('web')}
              className={`px-6 py-3 rounded-lg font-semibold transition-all duration-300 flex items-center gap-2 ${
                filter === 'web'
                  ? 'bg-primary-600 dark:bg-primary-500 text-white shadow-md transform scale-105'
                  : 'text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400'
              }`}
            >
              <Icon name="browser" className="w-5 h-5" />
              Web Apps ({stats.web})
            </button>
          </div>
        </div>

        <h2 className="sr-only">App list</h2>

        {/* Apps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredApps.map((app, index) => (
            <AppCard
              key={`${app.title}-${index}`}
              index={index}
              title={app.title}
              description={app.description}
              image={app.imageUrl}
              demo={app.demo}
              link={app.link}
              tags={app.tags}
              appType={app.appType || 'web'}
              icon={
                <Icon
                  name={app.appType === 'location' ? 'mapPin' : 'browser'}
                  className="w-6 h-6"
                />
              }
              discontinued={app.discontinued}
            />
          ))}
        </div>

        {/* Empty State */}
        {filteredApps.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-2xl text-gray-500 dark:text-gray-400">
              No apps found in this category
            </p>
          </div>
        ) : null}
      </div>
    </section>
  )
}
