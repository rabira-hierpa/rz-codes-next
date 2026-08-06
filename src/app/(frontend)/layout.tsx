import type { Metadata } from 'next'
import React from 'react'

import '../../styles/globals.css'
import '../../styles/legacy.css'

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
 *
 * Deliberately inline and blocking. Moving it to an external file or deferring
 * it reintroduces the flash.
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
        {/*
          TODO(port): Header, Footer (which renders ContactForm on every route)
          and ThemeToggle land here during the component port. Keeping the
          layout minimal until then so the app boots and the styles can be
          diffed against the Gatsby build.
        */}
        <div className="min-h-screen bg-background-light dark:bg-background-dark transition-colors duration-300 flex flex-col">
          <main className="flex-1 w-full">{children}</main>
        </div>
      </body>
    </html>
  )
}
