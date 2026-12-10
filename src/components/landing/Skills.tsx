import React from 'react'

import { skills } from '@/content/landing'

import { ChipList, sectionTitle } from './ui'

/** Four groups a recruiter can match against a job description at a glance. */
export function Skills() {
  return (
    <section aria-labelledby="skills-title">
      <div className="mx-auto grid max-w-6xl gap-10 border-t border-black/[0.08] py-16 dark:border-white/10 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 id="skills-title" className={sectionTitle}>
              {skills.heading}
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{skills.intro}</p>
          </div>
        </div>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:col-span-8">
          {skills.groups.map((group) => (
            <div key={group.title} className="lp-reveal print:break-inside-avoid">
              <h3 className="text-lg font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                {group.title}
              </h3>
              <p className="mt-2 leading-relaxed text-neutral-600 dark:text-neutral-400">{group.summary}</p>
              <div className="mt-5">
                <ChipList items={group.items} label={group.title} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
