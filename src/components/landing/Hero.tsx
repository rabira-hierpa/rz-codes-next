import Image from 'next/image'
import React from 'react'

import dandiiHome from '@/assets/landing/dandii-home.webp'
import { CTA, hero } from '@/content/landing'

import { ArrowRightIcon } from './icons'
import { ButtonLink } from './ui'

/**
 * Above the fold: who (name and role), what (one-line value proposition), the
 * evidence (a live map-heavy web product built end to end) and the two next
 * steps. Static on purpose: no entrance animation delays the first read.
 */
export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="pb-16 pt-10 md:pb-20 md:pt-16">
      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <h1 id="hero-title">
            <span className="block font-geist-mono text-sm font-medium text-neutral-600 dark:text-neutral-400">
              {hero.name}
              <span aria-hidden="true" className="px-2 text-neutral-400 dark:text-neutral-500">
                /
              </span>
              <span className="sr-only">, </span>
              {hero.role}
            </span>
            <span className="sr-only">: </span>
            <span className="mt-5 block text-balance text-[2.25rem] font-semibold leading-[1.06] tracking-tight text-neutral-900 dark:text-neutral-50 sm:text-5xl lg:text-[3.25rem]">
              {hero.headline}
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-pretty !text-lg leading-relaxed text-neutral-600 dark:text-neutral-400 md:!text-xl">
            {hero.subtext}
          </p>

          {/* Hidden in print: buttons lose their fill on paper and do nothing there. */}
          <div className="mt-10 flex flex-wrap gap-3 print:hidden">
            <ButtonLink href={CTA.contact.href}>
              {CTA.contact.label}
              <ArrowRightIcon className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href={CTA.work.href} variant="secondary">
              {CTA.work.label}
            </ButtonLink>
          </div>
        </div>

        <figure className="lg:col-span-6">
          {/* Native 16:9 frame matches dandii-home.webp (1600x900) without cropping UI controls. */}
          <div className="relative aspect-[16/9] overflow-hidden rounded-xl border border-black/[0.08] bg-white dark:border-white/10 dark:bg-neutral-900">
            <Image
              src={dandiiHome}
              alt={hero.image.alt}
              fill
              preload
              placeholder="blur"
              sizes="(min-width: 1152px) 552px, (min-width: 1024px) 48vw, (min-width: 640px) 92vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <figcaption className="mt-3 text-sm leading-snug text-neutral-600 dark:text-neutral-400">
            {hero.image.caption}
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
