'use client'

import React, { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

const menuItems = [
  { path: 'https://blog.rz-codes.com', label: 'Blog', external: true },
  { path: '/projects', label: 'Projects' },
  { path: '/apps', label: 'Apps' },
  { path: '/designs', label: 'Designs' },
  { path: '/my-journey', label: 'My Journey' },
  { path: '/about', label: 'About' },
]

/**
 * Mobile menu uses React state (not the Gatsby checkbox hack) so it closes on
 * navigation — accepted deviation from "identical" in the approved plan.
 */
export function Header() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    setOpen(false)
  }, [pathname])

  const isActive = (path: string) => {
    if (path.startsWith('http')) return false
    return pathname === path || pathname.startsWith(`${path}/`)
  }

  return (
    <header className="lg:px-16 px-6 bg-surface-light dark:bg-surface-dark shadow-md flex flex-wrap items-center lg:py-0 py-2 transition-colors duration-300">
      <div className="flex-1 flex justify-between items-center">
        <Link href="/" className="flex text-lg font-semibold">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/logo.svg" width={50} height={50} className="p-2" alt="Rz Codes Logo" />
          <div className="mt-3 text-primary-600 dark:text-primary-400">Rz Codes</div>
        </Link>
      </div>

      <button
        type="button"
        className="cursor-pointer lg:hidden block p-2"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <svg
          className="fill-current text-gray-900 dark:text-gray-100"
          xmlns="http://www.w3.org/2000/svg"
          width="20"
          height="20"
          viewBox="0 0 20 20"
        >
          <title>menu</title>
          <path d="M0 3h20v2H0V3zm0 6h20v2H0V9zm0 6h20v2H0v-2z" />
        </svg>
      </button>

      <div
        className={`${open ? 'flex' : 'hidden'} lg:flex lg:items-center lg:w-auto w-full`}
        id="menu"
      >
        <nav>
          <ul className="text-xl text-center items-center gap-x-5 pt-4 md:gap-x-4 lg:text-lg lg:flex lg:pt-0">
            {menuItems.map((item) => {
              const className = `hover:pb-4 hover:border-b-4 hover:border-secondary-400 transition-colors duration-200 ${
                isActive(item.path)
                  ? 'text-secondary-600 dark:text-secondary-300 pb-4 border-b-4 border-primary-600 dark:border-primary-400'
                  : 'text-primary-600 dark:text-primary-400'
              }`
              return (
                <li key={item.path} className="py-2 lg:py-0">
                  {item.external ? (
                    <a className={className} href={item.path}>
                      {item.label}
                    </a>
                  ) : (
                    <Link className={className} href={item.path}>
                      {item.label}
                    </Link>
                  )}
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
