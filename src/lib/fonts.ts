import { Geist, Geist_Mono } from 'next/font/google'

/**
 * Self-hosted via next/font: no render-blocking Google Fonts request and no
 * font-swap layout shift.
 *
 * Only the CSS variables are applied on <html> (see the frontend layout), so
 * nothing changes for pages that don't opt in: the body font is still Poppins
 * from globals.css. The landing page and the header opt in with the
 * `font-geist` / `font-geist-mono` Tailwind families.
 */
export const geistSans = Geist({
  subsets: ['latin'],
  variable: '--font-geist-sans',
  display: 'swap',
})

export const geistMono = Geist_Mono({
  subsets: ['latin'],
  variable: '--font-geist-mono',
  display: 'swap',
})
