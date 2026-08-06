import type { Metadata } from 'next'
import React from 'react'

import '../../styles/globals.css'
import '../../styles/legacy.css'
import { ThemeProvider } from '@/components/theme/ThemeProvider'
import { ThemeToggle } from '@/components/theme/ThemeToggle'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'

export const metadata: Metadata = {
  title: 'Rz Codes',
  description:
    'Portfolio of Rabra Hierpa (Rz Codes): full-stack developer, GIS specialist, and open-source contributor.',
}

/**
 * Sets the theme class before first paint.
 *
 * The Gatsby site hid the entire page (`visibility: hidden`) until React
 * mounted, which avoided a wrong-theme flash by showing a blank frame instead.
 * This does the same job without the blank frame: the class is on <html> before
 * the browser paints anything.
 */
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

export default function FrontendLayout({ children }: { children: React.ReactNode }) {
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
              {children}
            </main>
            <Footer />
            <ThemeToggle />
          </div>
        </ThemeProvider>
      </body>
    </html>
  )
}
