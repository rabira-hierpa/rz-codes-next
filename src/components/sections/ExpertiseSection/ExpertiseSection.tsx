import React from 'react'
import { Icon } from '@/icons'
import { accentToClasses, type Accent } from '@/lib/theme-options'
import { ExpertiseCard } from './ExpertiseCard'

export type ExpertiseItem = {
  title: string
  description: string
  iconKey: string
  accent: string
}

export type ExpertiseSectionProps = {
  title: string
  items: ExpertiseItem[]
}

export function ExpertiseSection({ title, items }: ExpertiseSectionProps) {
  return (
    <section className="py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-7xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-text-light dark:text-text-dark">
          {title}
        </h2>

        {/* Expertise Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {items.map((expertise) => (
            <ExpertiseCard
              key={expertise.title}
              title={expertise.title}
              description={expertise.description}
              color={accentToClasses(expertise.accent as Accent)}
              icon={<Icon name={expertise.iconKey} className="w-12 h-12" />}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
