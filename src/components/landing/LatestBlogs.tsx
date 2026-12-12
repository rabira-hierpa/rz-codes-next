import Image from 'next/image'
import React from 'react'

import { writing } from '@/content/landing'
import type { LandingBlogPost } from '@/lib/landing-data'

import { TextLink, sectionTitle } from './ui'

/**
 * Latest technical posts fetched from blog.rz-codes.com with featured cover images.
 * Uses borderless editorial columns so it stays visually distinct from SelectedWork
 * and TopRepos.
 */
export function LatestBlogs({ posts }: { posts: LandingBlogPost[] }) {
  return (
    <section id="writing" aria-labelledby="writing-title" className="scroll-mt-24">
      <div className="mx-auto max-w-6xl border-t border-black/[0.08] py-16 dark:border-white/10 md:py-24">
        <h2 id="writing-title" className={sectionTitle}>
          {writing.heading}
        </h2>
        <p className="mt-4 max-w-2xl leading-relaxed text-neutral-600 dark:text-neutral-400">{writing.intro}</p>

        {posts.length === 0 ? (
          <p className="mt-8 leading-relaxed text-neutral-600 dark:text-neutral-400">{writing.empty}</p>
        ) : (
          <ol className="mt-10 grid gap-x-8 gap-y-12 md:mt-12 md:grid-cols-3">
            {posts.map((post) => (
              <li key={post.id} className="lp-reveal flex flex-col print:break-inside-avoid">
                {post.image ? (
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="group relative mb-5 block aspect-[16/9] overflow-hidden rounded-xl border border-black/[0.08] bg-neutral-100 dark:border-white/10 dark:bg-neutral-900"
                  >
                    <Image
                      src={post.image.src}
                      alt={post.image.alt}
                      fill
                      sizes="(min-width: 1152px) 362px, (min-width: 768px) 32vw, 100vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </a>
                ) : (
                  <div className="mb-5 border-t border-black/[0.08] dark:border-white/10" />
                )}

                {post.date ? (
                  <time
                    dateTime={post.isoDate}
                    className="font-geist-mono text-xs text-neutral-600 dark:text-neutral-400"
                  >
                    {post.date}
                  </time>
                ) : null}
                <h3 className="mt-2.5 text-lg font-semibold leading-snug tracking-tight text-neutral-900 dark:text-neutral-100">
                  <a
                    href={post.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="transition-colors hover:text-primary-700 dark:hover:text-primary-400"
                  >
                    {post.title}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </h3>
                {post.excerpt ? (
                  <p className="mt-3 text-[15px] leading-relaxed text-neutral-600 dark:text-neutral-400">
                    {post.excerpt}
                  </p>
                ) : null}
                <div className="mt-auto pt-5">
                  <TextLink href={post.href}>Read article</TextLink>
                </div>
              </li>
            ))}
          </ol>
        )}

        <div className="mt-10">
          <TextLink href={writing.more.href}>{writing.more.label}</TextLink>
        </div>
      </div>
    </section>
  )
}
