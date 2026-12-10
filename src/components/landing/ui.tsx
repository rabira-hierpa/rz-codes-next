import Link from 'next/link'
import React from 'react'

import { ArrowRightIcon, ArrowUpRightIcon } from './icons'

/**
 * Shared landing primitives.
 *
 * Radius rule for the whole page: containers and media `rounded-xl`, buttons
 * `rounded-lg`, chips `rounded-md`. Brand red is the only accent: solid
 * primary-600 for buttons (white text, 4.8:1), primary-700 / primary-400 for
 * text links (5.8:1 / 6.3:1 on the page backgrounds).
 */

export const isExternal = (href: string) => /^https?:\/\//.test(href)

const NEW_TAB = 'opens in a new tab'

const buttonBase =
  'inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg px-5 py-3 text-[15px] font-medium leading-5 transition-colors duration-200 active:translate-y-px'

const buttonVariants = {
  primary: 'bg-primary-600 text-white hover:bg-primary-700',
  secondary:
    'border border-black/15 text-neutral-900 hover:bg-black/[0.04] dark:border-white/20 dark:text-neutral-100 dark:hover:bg-white/[0.06]',
} as const

type ButtonLinkProps = {
  href: string
  children: React.ReactNode
  variant?: keyof typeof buttonVariants
  className?: string
}

export function ButtonLink({ href, children, variant = 'primary', className = '' }: ButtonLinkProps) {
  const cls = `${buttonBase} ${buttonVariants[variant]} ${className}`

  if (href.startsWith('#')) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    )
  }
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
        <span className="sr-only"> ({NEW_TAB})</span>
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  )
}

type TextLinkProps = {
  href: string
  children: React.ReactNode
  /** Extra words for screen readers only, e.g. "PDF". */
  srHint?: string
  className?: string
}

/** Accent text link with a trailing arrow (diagonal for links that leave the site). */
export function TextLink({ href, children, srHint, className = '' }: TextLinkProps) {
  const external = isExternal(href)
  const cls = `group inline-flex items-center gap-1.5 rounded-sm font-medium text-primary-700 underline-offset-4 hover:underline dark:text-primary-400 ${className}`
  const arrow = external ? (
    <ArrowUpRightIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px" />
  ) : (
    <ArrowRightIcon className="h-4 w-4 shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
  )
  const hint = [srHint, external ? NEW_TAB : null].filter(Boolean).join(', ')

  const content = (
    <>
      {children}
      {hint ? <span className="sr-only"> ({hint})</span> : null}
      {arrow}
    </>
  )

  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {content}
      </a>
    )
  }
  if (href.startsWith('#')) {
    return (
      <a href={href} className={cls}>
        {content}
      </a>
    )
  }
  return (
    <Link href={href} className={cls}>
      {content}
    </Link>
  )
}

/** Monospace tags for tools and technologies. */
export function ChipList({ items, label }: { items: readonly string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-black/[0.08] bg-white px-2.5 py-1 font-geist-mono text-[13px] leading-5 text-neutral-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-neutral-300"
        >
          {item}
        </li>
      ))}
    </ul>
  )
}

/** print:break-after-avoid keeps a heading on the same printed page as its first card. */
export const sectionTitle =
  'font-geist text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-100 md:text-4xl print:break-after-avoid'
