import type { Metadata } from 'next'
import React from 'react'

import '../styles/globals.css'
import '../styles/legacy.css'
import { ThemeProvider } from '@/components/theme/ThemeProvider'
import { ThemeToggle } from '@/components/theme/ThemeToggle'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { NotFoundSection } from '@/components/sections/NotFoundSection/NotFoundSection'

export const metadata: Metadata = {
  title: 'Page not found | Rz Codes',
  description: 'The page you are looking for does not exist or has been moved.',
  robots: { index: false, follow: false },
}

const themeScript = `
(function () {
  try {
    var stored = localStorage.getItem('theme');
    var dark = stored
      ? stored === 'dark'
      : window.matchMedia('(prefers-color-scheme: dark)').matches;
    document.documentElement.classList.toggle('dark', dark);
  } catch (e) {}
})();
`

/**
 * Root-level not-found: unmatched URLs outside a route segment do not use
 * `(frontend)/not-found.tsx`. This file provides the portfolio shell + 404 UI.
 */
export default function GlobalNotFound() {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <ThemeProvider>
          <div className="min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-300 flex flex-col">
            <Header />
            <main className="flex-1 w-full" style={{ padding: '0 1.0875rem 1.45rem' }}>
              <NotFoundSection />
            </main>
            <Footer />
            <ThemeToggle />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
