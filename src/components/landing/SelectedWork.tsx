import Image from 'next/image'
import React from 'react'

import { work, type CaseStudy } from '@/content/landing'

import { ChipList, TextLink, sectionTitle } from './ui'

/**
 * Four map-heavy web applications arranged in a 1 + 2 + 1 bento layout (zero
 * empty cells). Every card answers the same questions in the same order so HR
 * managers and startup founders can compare scope at a glance: what the app
 * does, my engineering role, the production outcome, the stack and live links.
 */

const card =
  'lp-reveal overflow-hidden rounded-xl border border-black/[0.08] bg-white dark:border-white/10 dark:bg-white/[0.04] print:break-inside-avoid'

const divider = 'border-black/[0.08] dark:border-white/10'

function CaseBody({
  study,
  featured = false,
  className = '',
}: {
  study: CaseStudy
  featured?: boolean
  className?: string
}) {
  const titleId = `${study.id}-title`

  return (
    <div className={`flex flex-1 flex-col p-6 sm:p-8 lg:p-10 ${className}`}>
      <p className="font-geist-mono !text-xs text-neutral-600 dark:text-neutral-400">{study.context}</p>
      <h3
        id={titleId}
        className={`mt-3 text-balance font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 ${
          featured ? 'text-2xl md:text-[1.875rem] md:leading-tight' : 'text-xl md:text-2xl'
        }`}
      >
        {study.title}
      </h3>
      <p className="mt-4 leading-relaxed text-neutral-600 dark:text-neutral-400">{study.summary}</p>

      <dl className={`mt-6 grid gap-5 border-t pt-6 ${divider} ${featured ? 'sm:grid-cols-2' : ''}`}>
        <div>
          <dt className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">My role</dt>
          <dd className="mt-1 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            {study.role}
          </dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-neutral-900 dark:text-neutral-100">Result</dt>
          <dd className="mt-1 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
            {study.result}
          </dd>
        </div>
      </dl>

      <div className="mt-6">
        <ChipList items={study.stack} label={`Tools used for ${study.title}`} />
      </div>

      <ul className="mt-auto flex flex-wrap gap-x-6 gap-y-3 pt-8">
        {study.links.map((link) => (
          <li key={link.href}>
            <TextLink href={link.href} srHint={link.kind === 'paper' ? 'PDF' : undefined}>
              {link.label}
            </TextLink>
          </li>
        ))}
      </ul>
    </div>
  )
}

function CaseImage({ study, sizes, className = '' }: { study: CaseStudy; sizes: string; className?: string }) {
  const image = study.image
  if (!image) return null
  const contain = image.fit === 'contain'

  return (
    <div className={`relative overflow-hidden ${contain ? 'bg-white' : 'bg-neutral-100 dark:bg-neutral-900'} ${className}`}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        sizes={sizes}
        // Static imports carry a blurDataURL; remote URLs do not.
        placeholder={typeof image.src === 'string' ? 'empty' : 'blur'}
        className={
          contain
            ? 'object-contain p-6 sm:p-8'
            : `object-cover ${image.position === 'top' ? 'object-top' : 'object-center'}`
        }
      />
    </div>
  )
}

function MetricsPanel({ study, className = '' }: { study: CaseStudy; className?: string }) {
  if (!study.metrics?.length) return null

  return (
    <div
      className={`flex flex-col justify-center gap-6 bg-neutral-50 p-6 dark:bg-white/[0.02] sm:p-8 ${className}`}
    >
      {study.metricsLabel ? (
        <p className="font-geist-mono !text-xs text-neutral-600 dark:text-neutral-400">{study.metricsLabel}</p>
      ) : null}
      <dl className="grid grid-cols-3 gap-4">
        {study.metrics.map((metric) => (
          <div key={metric.label} className="flex flex-col-reverse gap-1.5">
            <dt className="text-sm text-neutral-600 dark:text-neutral-400">{metric.label}</dt>
            <dd className="font-geist-mono text-xl font-medium tracking-tight text-neutral-900 dark:text-neutral-100 sm:text-3xl sm:leading-none md:text-2xl lg:text-4xl">
              {metric.value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  )
}

export function SelectedWork() {
  const studies = work.caseStudies as CaseStudy[]
  const featured = studies[0]
  const middlePair = studies.slice(1, 3)
  const trailing = studies.slice(3)

  return (
    <section id="work" aria-labelledby="work-title" className="py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <h2 id="work-title" className={sectionTitle}>
          {work.heading}
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-neutral-600 dark:text-neutral-400">{work.intro}</p>

        <div className="mt-10 grid gap-6 md:mt-12">
          {featured ? (
            <article
              aria-labelledby={`${featured.id}-title`}
              className={`${card} grid lg:grid-cols-12`}
            >
              <div
                className={`flex items-center justify-center border-b bg-neutral-100/80 p-4 dark:bg-white/[0.02] sm:p-6 lg:col-span-6 lg:border-b-0 lg:border-r lg:p-8 ${divider}`}
              >
                <CaseImage
                  study={featured}
                  sizes="(min-width: 1152px) 510px, (min-width: 1024px) 46vw, 100vw"
                  className="aspect-[16/9] w-full rounded-lg border border-black/[0.08] dark:border-white/10"
                />
              </div>
              <CaseBody study={featured} featured className="lg:col-span-6" />
            </article>
          ) : null}

          {middlePair.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2">
              {middlePair.map((study) => (
                <article key={study.id} aria-labelledby={`${study.id}-title`} className={`${card} flex flex-col`}>
                  {study.image ? (
                    <CaseImage
                      study={study}
                      sizes="(min-width: 1152px) 564px, (min-width: 768px) 50vw, 100vw"
                      className={`aspect-[16/9] border-b ${divider}`}
                    />
                  ) : (
                    <MetricsPanel study={study} className={`aspect-[16/9] border-b ${divider}`} />
                  )}
                  <CaseBody study={study} />
                </article>
              ))}
            </div>
          ) : null}

          {trailing.map((study) => (
            <article
              key={study.id}
              aria-labelledby={`${study.id}-title`}
              className={`${card} grid lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)]`}
            >
              <CaseImage
                study={study}
                sizes="(min-width: 1152px) 480px, (min-width: 1024px) 42vw, 100vw"
                className={`aspect-[551/529] max-h-[26rem] w-full border-b lg:order-2 lg:aspect-auto lg:max-h-none lg:border-b-0 lg:border-l ${divider}`}
              />
              <CaseBody study={study} featured className="lg:order-1" />
            </article>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          {work.more.map((link) => (
            <TextLink key={link.href} href={link.href}>
              {link.label}
            </TextLink>
          ))}
        </div>
      </div>
    </section>
  )
}
