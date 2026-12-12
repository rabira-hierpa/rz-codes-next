import React from 'react'

import { openSource } from '@/content/landing'
import type { LandingGitHubRepo } from '@/lib/landing-data'

import { GitHubIcon, StarIcon } from './icons'
import { TextLink, sectionTitle } from './ui'

/**
 * Top-starred original repositories for @rabira-hierpa.
 * Arranged as a 2x2 grid (4 repos, zero empty cells) with live star counts,
 * primary language and direct links to source and live deployments.
 */
export function TopRepos({ repos }: { repos: LandingGitHubRepo[] }) {
  return (
    <section id="open-source" aria-labelledby="open-source-title" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl border-t border-black/[0.08] py-16 dark:border-white/10 md:py-24">
        <h2 id="open-source-title" className={sectionTitle}>
          {openSource.heading}
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-neutral-600 dark:text-neutral-400">{openSource.intro}</p>

        {repos.length === 0 ? (
          <p className="mt-8 leading-relaxed text-neutral-600 dark:text-neutral-400">{openSource.empty}</p>
        ) : (
          <ul className="mt-10 grid gap-6 md:mt-12 md:grid-cols-2">
            {repos.map((repo) => (
              <li
                key={repo.name}
                className="lp-reveal flex flex-col rounded-xl border border-black/[0.08] bg-white p-6 dark:border-white/10 dark:bg-white/[0.04] sm:p-7 print:break-inside-avoid"
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <GitHubIcon className="h-4 w-4 shrink-0 text-neutral-500 dark:text-neutral-400" />
                    <h3 className="truncate font-geist-mono text-base font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
                      <a
                        href={repo.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="transition-colors hover:text-primary-700 dark:hover:text-primary-400"
                      >
                        {repo.name}
                        <span className="sr-only"> (opens in a new tab)</span>
                      </a>
                    </h3>
                  </div>

                  <span
                    aria-label={`${repo.stars} stars`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-black/[0.08] bg-neutral-50 px-2.5 py-1 font-geist-mono text-xs font-medium text-neutral-800 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-200"
                  >
                    <StarIcon className="h-3.5 w-3.5 text-neutral-600 dark:text-neutral-400" />
                    {repo.stars}
                  </span>
                </div>

                <p className="mt-3 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                  {repo.description}
                </p>

                <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
                  <div className="flex flex-wrap items-center gap-3 font-geist-mono text-xs text-neutral-600 dark:text-neutral-400">
                    {repo.language ? (
                      <span className="rounded-md border border-black/[0.08] bg-white px-2.5 py-1 text-neutral-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300">
                        {repo.language}
                      </span>
                    ) : null}
                    {repo.forks > 0 ? <span>{repo.forks} forks</span> : null}
                  </div>

                  <div className="flex flex-wrap items-center gap-5">
                    {repo.homepage ? <TextLink href={repo.homepage}>Live app</TextLink> : null}
                    <TextLink href={repo.href}>View repo</TextLink>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        )}

        <div className="mt-10">
          <TextLink href={openSource.more.href}>{openSource.more.label}</TextLink>
        </div>
      </div>
    </section>
  )
}
