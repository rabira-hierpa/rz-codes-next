import React from 'react'

import { experience } from '@/content/landing'

import { TextLink, sectionTitle } from './ui'

const row = 'grid gap-1.5 sm:grid-cols-[10rem_minmax(0,1fr)] sm:gap-8 print:break-inside-avoid'
const label = 'font-geist-mono text-sm leading-6 text-neutral-600 dark:text-neutral-400'

/** A scannable CV: period, title, employer and one line of impact per role. */
export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24">
      <div className="mx-auto grid max-w-6xl gap-10 border-t border-black/[0.08] py-16 dark:border-white/10 md:py-24 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-24">
            <h2 id="experience-title" className={sectionTitle}>
              {experience.heading}
            </h2>
            <p className="mt-4 max-w-sm leading-relaxed text-neutral-600 dark:text-neutral-400">
              {experience.intro}
            </p>
            <div className="mt-6">
              <TextLink href={experience.more.href}>{experience.more.label}</TextLink>
            </div>
          </div>
        </div>

        <div className="lp-reveal lg:col-span-8">
          <ol className="border-t border-black/[0.08] dark:border-white/10">
            {experience.roles.map((role) => (
              <li
                key={`${role.org}-${role.period}`}
                className={`${row} border-b border-black/[0.08] py-6 dark:border-white/10`}
              >
                <div className={label}>{role.period}</div>
                <div>
                  <h3 className="font-semibold leading-6 text-neutral-900 dark:text-neutral-100">{role.title}</h3>
                  <div className="mt-0.5 text-[15px] leading-6 text-neutral-700 dark:text-neutral-300">
                    {role.org}
                    <span aria-hidden="true" className="px-1.5 text-neutral-400 dark:text-neutral-500">
                      ·
                    </span>
                    <span className="sr-only">, </span>
                    <span className="text-neutral-600 dark:text-neutral-400">{role.place}</span>
                  </div>
                  <p className="mt-2 leading-relaxed text-neutral-600 dark:text-neutral-400">{role.summary}</p>
                </div>
              </li>
            ))}
          </ol>

          <p className="mt-6 leading-relaxed text-neutral-600 dark:text-neutral-400 sm:ml-[12rem]">{experience.also}</p>

          <div className={`${row} mt-10`}>
            <h3 className={label}>Education</h3>
            <div>
              <div className="font-semibold leading-6 text-neutral-900 dark:text-neutral-100">
                {experience.education.title}
              </div>
              <div className="mt-0.5 text-[15px] leading-6 text-neutral-600 dark:text-neutral-400">
                {experience.education.org}
              </div>
              {experience.education.note ? (
                <p className="mt-2 leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {experience.education.note}
                </p>
              ) : null}
              {experience.education.links?.length ? (
                <ul className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
                  {experience.education.links.map((link) => (
                    <li key={link.href}>
                      <TextLink href={link.href} srHint={link.kind === 'paper' ? 'PDF' : undefined}>
                        {link.label}
                      </TextLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
