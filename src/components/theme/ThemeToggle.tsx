'use client'

import React from 'react'
import { useTheme } from './ThemeProvider'

/**
 * Neutral on purpose: brand red is reserved for calls to action, so the toggle
 * reads as a utility rather than a second primary button. Ink icon on a surface
 * with a hairline border (icon contrast well above the 3:1 minimum).
 */
export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="fixed bottom-6 right-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-lg border border-black/10 bg-white/90 text-neutral-900 shadow-sm backdrop-blur transition-colors duration-200 hover:bg-neutral-100 active:translate-y-px dark:border-white/15 dark:bg-neutral-900/90 dark:text-neutral-100 dark:hover:bg-neutral-800 print:hidden"
      aria-label="Toggle theme"
      title={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
    >
      {/* Both icons in DOM; CSS dark: shows the right one so SSR matches the script */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-5 dark:hidden"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
        />
      </svg>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        className="hidden h-5 w-5 dark:block"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
        aria-hidden
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
        />
      </svg>
    </button>
  )
}
