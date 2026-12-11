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
 * Site header styled to match blog.rz-codes.com (solid surface bar, shadow-md,
 * padded 50px logo + red Rz Codes wordmark, 18px primary-colored nav links with
 * 4px yellow hover / active bottom borders), plus the "Get in touch" CTA.
 */
export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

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
        ? `block whitespace-nowrap border-b-4 pb-3 pt-3.5 text-lg transition-colors duration-200 ${
            active
              ? 'border-primary-600 text-secondary-600 dark:border-primary-400 dark:text-secondary-300'
              : 'border-transparent text-primary-600 hover:border-secondary-400 dark:text-primary-400'
          }`
        : `block rounded-lg px-3 py-2.5 text-lg font-medium transition-colors duration-200 ${
            active
              ? 'bg-black/[0.04] text-secondary-600 dark:bg-white/[0.06] dark:text-secondary-300'
              : 'text-primary-600 hover:bg-black/[0.04] dark:text-primary-400 dark:hover:bg-white/[0.06]'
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
    <header className="bg-surface-light px-6 py-2 shadow-md transition-colors duration-300 dark:bg-surface-dark lg:px-16 lg:py-0 print:hidden">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-1 items-center">
          <Link href="/" className="flex items-center text-lg font-semibold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/logo.svg" width={50} height={50} alt="Rz Codes" className="h-[50px] w-[50px] p-2" />
            <span className="mt-1 text-primary-600 dark:text-primary-400">Rz Codes</span>
          </Link>
        </div>

        <div className="flex items-center gap-5">
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="m-0 flex list-none items-center gap-5 p-0">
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
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center rounded-lg text-primary-600 hover:bg-black/[0.04] dark:text-primary-400 dark:hover:bg-white/[0.06] lg:hidden"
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
      </div>

      <nav id="mobile-menu" aria-label="Main" hidden={!open} className="pb-3 pt-2 lg:hidden">
        <ul className="grid gap-1 border-t border-black/[0.08] pt-3 dark:border-white/10">
          {menuItems.map((item) => (
            <li key={item.path}>{renderLink(item, 'panel')}</li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
