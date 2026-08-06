import React from 'react'
import Link from 'next/link'

const quickLinks = [
  { path: '/', label: 'Home' },
  { path: '/blog', label: 'Blog' },
  { path: '/projects', label: 'Projects' },
  { path: '/apps', label: 'Apps' },
]

const moreLinks = [
  { path: '/designs', label: 'Designs' },
  { path: '/my-journey', label: 'My Journey' },
  { path: '/about', label: 'About' },
]

const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://www.github.com/rabira-hierpa',
    label: 'GitHub Profile',
    path: 'M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/rabira',
    label: 'LinkedIn Profile',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/rzcodes',
    label: 'Twitter Profile',
    path: 'M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@rzcodes',
    label: 'YouTube Channel',
    path: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
  },
]

function NavColumn({
  title,
  links,
}: {
  title: string
  links: { path: string; label: string }[]
}) {
  return (
    <div>
      <h3 className="text-lg font-bold mb-4 text-primary-600 dark:text-primary-400">{title}</h3>
      <ul className="space-y-3">
        {links.map((link) => (
          <li key={link.path}>
            <Link
              href={link.path}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors duration-200 flex items-center group"
            >
              <svg
                className="w-4 h-4 mr-2 opacity-0 group-hover:opacity-100 transition-opacity"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

/**
 * Footer chrome without ContactForm for now — the form ports with the about
 * page / contactSection global. Contact CTA links to mailto until then.
 */
export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="text-text-light dark:text-text-dark transition-colors duration-300">
      <div className="bg-surface-light dark:bg-surface-dark border-b border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12 text-center space-y-4">
          <h2 className="text-2xl md:text-3xl font-bold text-primary-600 dark:text-primary-400">
            Let&apos;s work together
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-xl mx-auto">
            Have a project in mind? Reach out — ContactForm lands here when the contactSection
            global is wired.
          </p>
          <a
            href="mailto:rzcodes.biz@gmail.com"
            className="inline-flex items-center px-6 py-3 rounded-lg bg-gradient-to-r from-primary-600 to-secondary-600 text-white font-semibold hover:opacity-90 transition-opacity"
          >
            rzcodes.biz@gmail.com
          </a>
        </div>
      </div>

      <div className="bg-gradient-to-b from-surface-light to-background-light dark:from-surface-dark dark:to-background-dark border-t border-gray-200 dark:border-gray-700">
        <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
            <div className="space-y-4">
              <Link href="/" className="inline-block">
                <div className="flex items-center space-x-3 group">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo.svg"
                    alt="Rz Codes Logo"
                    className="w-12 h-12 transition-transform group-hover:scale-110 duration-300"
                  />
                  <span className="text-2xl font-bold text-primary-600 dark:text-primary-400">
                    Rz Codes
                  </span>
                </div>
              </Link>
              <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">
                Software Engineer, GIS Developer, and FOSS enthusiast crafting innovative solutions
                for web and mobile platforms.
              </p>
            </div>

            <NavColumn title="Quick Links" links={quickLinks} />
            <NavColumn title="Explore" links={moreLinks} />

            <div>
              <h3 className="text-lg font-bold mb-4 text-primary-600 dark:text-primary-400">
                Connect With Me
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                Follow me on social media for updates, tutorials, and tech insights.
              </p>
              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={link.label}
                    className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-primary-600 hover:text-white dark:hover:bg-primary-500 transform hover:scale-110 transition-all duration-300 shadow-sm hover:shadow-md"
                    title={link.name}
                  >
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" clipRule="evenodd" d={link.path} />
                    </svg>
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-6 md:px-8 lg:px-12 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="text-sm text-gray-600 dark:text-gray-400">
                © {year} Rz Codes. All rights reserved. Made with{' '}
                <span className="text-red-500 inline-block animate-pulse">♥</span> by{' '}
                <a
                  href="https://www.rz-codes.com"
                  className="text-secondary-600 dark:text-secondary-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors font-semibold"
                >
                  Rabra Hierpa
                </a>
              </div>
              <div className="flex items-center gap-6 text-sm">
                <Link
                  href="/about"
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  About
                </Link>
                <span className="text-gray-300 dark:text-gray-700">|</span>
                <a
                  href="mailto:rzcodes.biz@gmail.com"
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  Contact
                </a>
                <span className="text-gray-300 dark:text-gray-700">|</span>
                <Link
                  href="/blog"
                  className="text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
                >
                  Blog
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
