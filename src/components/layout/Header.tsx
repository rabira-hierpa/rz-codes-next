'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { CTA } from '@/content/site'

const menuItems = [
  { path: 'https://blog.rz-codes.com', label: 'Blog', external: true },
  { path: '/projects', label: 'Projects' },
  { path: '/apps', label: 'Apps' },
  { path: '/designs', label: 'Designs' },
  { path: '/my-journey', label: 'My Journey' },
  { path: '/about', label: 'About' },
]

/**
 * Sticky site header. The contact CTA points at #contact, the contact section
 * the Footer renders on every page, so it works on inner pages too.
 *
 * Mobile menu uses React state (not the Gatsby checkbox hack) so it closes on
 * navigation — accepted deviation from "identical" in the approved plan.
 */
export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  // Close the menu when the route changes (including back/forward). Adjusting
  // state during render, not in an effect: https://react.dev/learn/you-might-not-need-an-effect#adjusting-some-state-when-a-prop-changes
  const [menuPathname, setMenuPathname] = useState(pathname)
  if (pathname !== menuPathname) {
    setMenuPathname(pathname)
    setOpen(false)
  }

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open])

  const isActive = (path: string) => {
    if (path.startsWith('http')) return false
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  const renderLink = (item: (typeof menuItems)[number], variant: 'bar' | 'panel') => {
    const active = isActive(item.path)
    const className =
      variant === 'bar'
        ? `relative rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 ${
            active
              ? 'text-neutral-900 after:absolute after:inset-x-3 after:-bottom-[13px] after:h-0.5 after:rounded-full after:bg-primary-600 dark:text-neutral-100 dark:after:bg-primary-400'
              : 'text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-100'
          }`
        : `block rounded-lg px-3 py-3 text-base font-medium ${
            active
              ? 'bg-black/[0.04] text-neutral-900 dark:bg-white/[0.06] dark:text-neutral-100'
              : 'text-neutral-700 hover:bg-black/[0.04] dark:text-neutral-300 dark:hover:bg-white/[0.06]'
          }`

    if (item.external) {
      return (
        <a className={className} href={item.path} onClick={() => setOpen(false)}>
          {item.label}
        </a>
      )
    }
    return (
      <Link
        className={className}
        href={item.path}
        aria-current={active ? 'page' : undefined}
        onClick={() => setOpen(false)}
      >
        {item.label}
      </Link>
    )
  }

  return (
    <header className="sticky top-0 z-40 border-b border-black/[0.08] bg-background-light/85 px-[1.0875rem] font-geist backdrop-blur-md dark:border-white/10 dark:bg-background-dark/85 print:hidden">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4">
        <Link href="/" className="mr-auto flex items-center gap-2.5 rounded-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" width={32} height={32} alt="" className="h-8 w-8" />
          <span className="text-[15px] font-semibold tracking-tight text-neutral-900 dark:text-neutral-100">
            Rz Codes
          </span>
        </Link>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {menuItems.map((item) => (
              <li key={item.path}>{renderLink(item, 'bar')}</li>
            ))}
          </ul>
        </nav>

        <a
          href={CTA.contact.href}
          onClick={() => setOpen(false)}
          className="inline-flex items-center whitespace-nowrap rounded-lg bg-primary-600 px-4 py-2 text-sm font-medium text-white transition-colors duration-200 hover:bg-primary-700 active:translate-y-px"
        >
          {CTA.contact.label}
        </a>

        <button
          type="button"
          className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-neutral-900 hover:bg-black/[0.04] dark:text-neutral-100 dark:hover:bg-white/[0.06] lg:hidden"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <svg
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {open ? <path d="M6 18 18 6M6 6l12 12" /> : <path d="M3.75 6.75h16.5M3.75 12h16.5M3.75 17.25h16.5" />}
          </svg>
        </button>
      </div>

      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="mx-auto max-w-6xl pb-4 lg:hidden">
        <ul className="grid gap-1 border-t border-black/[0.08] pt-3 dark:border-white/10">
          {menuItems.map((item) => (
            <li key={item.path}>{renderLink(item, 'panel')}</li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
