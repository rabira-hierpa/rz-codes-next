import React from 'react'
import { yearsOfExperience } from '@/lib/experience'

export type WorkExperienceRole = {
  role: string
  company: string
  location?: string
  period?: string
  type?: string
  description?: string
  achievements: string[]
  order: number
}

export type WorkExperienceProps = {
  roles: WorkExperienceRole[]
}

export function WorkExperience({ roles }: WorkExperienceProps) {
  const experiences = [...roles].sort((a, b) => a.order - b.order)

  return (
    <section className="py-20 px-6 md:px-12 lg:px-20">
      <div className="max-w-6xl mx-auto">
        {/* Section Title */}
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 text-text-light dark:text-text-dark">
          Professional Journey
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-400 mb-16 text-lg">
          {yearsOfExperience()}+ years of building innovative solutions across continents
        </p>

        {/* Timeline */}
        <div className="relative timeline-container">
          {/* Timeline Line */}
          <div className="timeline-line"></div>

          {/* Experience Cards */}
          {experiences.map((exp, index) => (
            <div
              key={`${exp.role}-${exp.company}-${exp.period ?? index}`}
              className={`timeline-item ${
                index % 2 === 0 ? 'timeline-left' : 'timeline-right'
              }`}
            >
              {/* Timeline Dot */}
              <div className="timeline-dot"></div>

              {/* Card */}
              <div className="timeline-card experience-card bg-white dark:bg-surface-dark p-6 rounded-lg shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 dark:border-gray-700">
                {/* Type Badge */}
                {exp.type && (
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400 rounded-full mb-3">
                    {exp.type}
                  </span>
                )}

                {/* Role */}
                <h3 className="text-xl font-bold mb-2 text-text-light dark:text-text-dark">
                  {exp.role}
                </h3>

                {/* Company & Period */}
                <div className="mb-1">
                  <span className="text-primary-600 dark:text-primary-400 font-semibold">
                    {exp.company}
                  </span>
                  <span className="text-gray-500 dark:text-gray-500 text-sm ml-2">
                    {exp.location && `• ${exp.location}`}
                  </span>
                </div>
                {exp.period && (
                  <div className="text-gray-500 dark:text-gray-500 text-sm mb-4">
                    {exp.period}
                  </div>
                )}

                {/* Description */}
                {exp.description && (
                  <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                    {exp.description}
                  </p>
                )}

                {/* Achievements */}
                {exp.achievements.length > 0 && (
                  <ul className="space-y-2">
                    {exp.achievements.map((achievement, idx) => (
                      <li
                        key={idx}
                        className="flex items-start text-sm text-gray-600 dark:text-gray-400"
                      >
                        <svg
                          className="w-5 h-5 text-secondary-600 dark:text-secondary-400 mr-2 flex-shrink-0 mt-0.5"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        {achievement}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
