import type { Config } from 'tailwindcss'
import typography from '@tailwindcss/typography'

import { TAILWIND_SAFELIST } from './src/lib/theme-options'

/**
 * Ported from rz-codes.com/tailwind.config.js. The colour scales are copied
 * verbatim — changing any value changes the site.
 *
 * The `safelist` is the load-bearing addition. In the Gatsby site, gradient and
 * accent class strings lived inside .js files, so Tailwind's scanner saw them.
 * Here they come out of Postgres, which Tailwind cannot scan — without the
 * safelist those classes are never generated and the pills and accents render
 * unstyled, silently, in production only.
 *
 * TAILWIND_SAFELIST and the Payload `select` options are generated from the
 * same constant in src/lib/theme-options.ts so they cannot drift.
 */
export default {
  darkMode: 'class',
  content: ['./src/**/*.{js,jsx,ts,tsx,mdx}'],
  safelist: TAILWIND_SAFELIST,
  theme: {
    extend: {
      fontFamily: {
        poppins: ['Poppins', 'sans-serif'],
        // Landing redesign type system (variables set by next/font in src/lib/fonts.ts).
        geist: ['var(--font-geist-sans)', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        'geist-mono': ['var(--font-geist-mono)', 'ui-monospace', 'SFMono-Regular', 'Menlo', 'monospace'],
      },
      colors: {
        primary: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
        },
        secondary: {
          50: '#fefce8',
          100: '#fef9c3',
          200: '#fef08a',
          300: '#fde047',
          400: '#facc15',
          500: '#eab308',
          600: '#ca8a04',
          700: '#a16207',
          800: '#854d0e',
          900: '#713f12',
        },
        background: {
          light: '#f3f3f3',
          dark: '#1a1a1a',
        },
        surface: {
          light: '#ffffff',
          dark: '#2d2d2d',
        },
        text: {
          light: '#1a1a1a',
          dark: '#f3f3f3',
        },
      },
    },
  },
  plugins: [typography],
} satisfies Config
