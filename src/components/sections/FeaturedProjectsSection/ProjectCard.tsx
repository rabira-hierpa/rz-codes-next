import React from 'react'

export type ProjectCardProps = {
  title: string
  description: string
  image: string
  tags: string[]
  type: 'location' | 'web' | string
  icon: React.ReactNode
  index?: number
  discontinued?: boolean
}

/**
 * ProjectCard Component
 * Displays a single featured project with image, title, description, and tags
 */
export function ProjectCard({
  title,
  description,
  image,
  tags,
  type,
  icon,
  index = 0,
  discontinued = false,
}: ProjectCardProps) {
  const truncatedDescription =
    description.length > 150 ? description.substring(0, 150) + '...' : description

  // Filter out "Archived" tag from display
  const displayTags = tags.filter((tag) => tag !== 'Archived')

  return (
    <div
      className={`project-card project-card-glow-${index} bg-white dark:bg-surface-dark rounded-lg shadow-md hover:shadow-xl transform hover:-translate-y-2 flex flex-col border border-gray-100 dark:border-gray-700`}
    >
      {/* Project Image */}
      <div className="relative h-48 overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
          loading="lazy"
        />
        {/* Archived Badge - Top Left */}
        {discontinued && (
          <div className="absolute top-4 left-4 bg-secondary-600 dark:bg-secondary-500 text-white px-3 py-1 rounded-full shadow-md text-xs font-semibold">
            Archived
          </div>
        )}
        {/* Type Badge */}
        <div className="absolute top-4 right-4 bg-white dark:bg-gray-900 rounded-full p-2 shadow-md">
          <div
            className={
              type === 'location'
                ? 'text-yellow-600 dark:text-yellow-400'
                : 'text-primary-600 dark:text-primary-400'
            }
          >
            {icon}
          </div>
        </div>
      </div>

      {/* Project Details */}
      <div className="p-6 flex-grow flex flex-col">
        {/* Title */}
        <h3 className="text-xl font-bold mb-3 text-text-light dark:text-text-dark">
          {title}
        </h3>

        {/* Description */}
        <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow text-sm leading-relaxed">
          {truncatedDescription}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {displayTags.slice(0, 3).map((tag, tagIndex) => (
            <span
              key={tagIndex}
              className="px-3 py-1 text-xs font-medium bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-400 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
