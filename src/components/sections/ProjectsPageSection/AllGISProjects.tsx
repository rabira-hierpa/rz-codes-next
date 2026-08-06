'use client'

import React, { useState } from 'react'
import { GISProjectCard } from '@/components/sections/GISProjectsSection/GISProjectCard'

export type AllGISProject = {
  id: string | number
  title: string
  description: string
  img: string
  url: string
  data?: string | null
  tags: string[]
}

export type AllGISProjectsProps = {
  projects: AllGISProject[]
}

/**
 * All GIS projects grid with tag filters. Cards reuse GISProjectCard.
 */
export function AllGISProjects({ projects }: AllGISProjectsProps) {
  const [filter, setFilter] = useState('all')

  const allTags = [...new Set(projects.flatMap((project) => project.tags || []))]

  const filteredProjects =
    filter === 'all'
      ? projects
      : projects.filter((project) => project.tags?.includes(filter))

  return (
    <section className="py-20 px-6 md:px-12 lg:px-20 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-text-light dark:text-text-dark">
            All <span className="text-primary-600 dark:text-primary-400">GIS Projects</span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
            Explore the full portfolio of mapping solutions, spatial analysis, and location-based
            applications
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
              filter === 'all'
                ? 'bg-primary-600 text-white shadow-lg transform scale-105'
                : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
            }`}
          >
            All Projects ({projects.length})
          </button>
          {allTags.slice(0, 6).map((tag) => {
            const count = projects.filter((p) => p.tags?.includes(tag)).length
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setFilter(tag)}
                className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                  filter === tag
                    ? 'bg-primary-600 text-white shadow-lg transform scale-105'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                {tag} ({count})
              </button>
            )
          })}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <GISProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              img={project.img}
              url={project.url}
              data={project.data}
              tags={project.tags}
              index={index}
            />
          ))}
        </div>

        {/* No Results Message */}
        {filteredProjects.length === 0 ? (
          <div className="text-center py-20">
            <svg
              className="w-20 h-20 mx-auto mb-4 text-gray-400 dark:text-gray-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <p className="text-xl text-gray-500 dark:text-gray-400">
              No projects found with this filter
            </p>
            <button
              type="button"
              onClick={() => setFilter('all')}
              className="mt-4 px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Show All Projects
            </button>
          </div>
        ) : null}
      </div>
    </section>
  )
}
