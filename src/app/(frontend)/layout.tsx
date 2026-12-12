import type { Metadata } from 'next'
import React from 'react'

import '../../styles/globals.css'
import '../../styles/legacy.css'
import { ThemeProvider } from '@/components/theme/ThemeProvider'
import { ThemeToggle } from '@/components/theme/ThemeToggle'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { JsonLd } from '@/components/seo/JsonLd'
import { SITE_URL } from '@/content/site'
import { geistMono, geistSans } from '@/lib/fonts'
import { siteGraph } from '@/lib/structured-data'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: 'Rabra Hierpa | Rz Codes', template: '%s | Rz Codes' },
  description:
    'Portfolio of Rabra Hierpa (Rz Codes): full-stack developer, GIS specialist, and open-source contributor.',
  applicationName: 'Rz Codes',
  authors: [{ name: 'Rabra Hierpa', url: SITE_URL }],
  icons: { icon: '/logo.svg' },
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
    // data-scroll-behavior: Next 16 only suspends smooth scrolling during route
    // changes when this is set, so in-page anchors glide but navigations jump.
    // motion-reduce:scroll-auto overrides the unconditional `html { scroll-behavior:
    // smooth }` in legacy.css (a class beats a type selector). scroll-pt-20 keeps
    // anchor targets and focused elements clear of the sticky header (h-16), and
    // scroll-pb-24 clear of the fixed theme toggle (WCAG 2.4.11).
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} scroll-smooth scroll-pb-24 scroll-pt-20 motion-reduce:scroll-auto`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <JsonLd data={siteGraph} />
        <ThemeProvider>
          <div className="min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-300 flex flex-col">
            <a
              href="#main"
              className="sr-only font-geist focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-neutral-900 focus:shadow-lg"
            >
              Skip to content
            </a>
            <Header />
            <main id="main" className="flex-1 w-full" style={{ padding: '0 1.0875rem 1.45rem' }}>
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
