import React from 'react'

/**
 * Icons stay in code, keyed by name; the CMS stores only the key.
 *
 * In the Gatsby site these were JSX <svg> elements stored *as data* inside
 * ExpertiseSection.js, apps.js and Footer.js. JSX cannot round-trip through a
 * text field or cross the RSC boundary, so the registry is the fix: Payload
 * gives editors a dropdown of these keys, and the component looks up the real
 * SVG here.
 *
 * Paths are copied verbatim from the Gatsby components.
 */

type IconProps = { className?: string }

const stroke = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  strokeWidth: 2,
}

/** ExpertiseSection.js — "Web Development" card */
const Code = ({ className = 'w-12 h-12' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path {...stroke} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
  </svg>
)

/** ExpertiseSection.js — "GIS Development" card. Also apps.js appType=location. */
const MapPin = ({ className = 'w-12 h-12' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path {...stroke} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
    <path {...stroke} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
  </svg>
)

/** apps.js — appType=web */
const Browser = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path
      {...stroke}
      d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"
    />
  </svg>
)

/** ContactForm.js — email card */
const Mail = ({ className = 'w-6 h-6' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path {...stroke} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
  </svg>
)

/** LatestInsightsSection.js — section header */
const Lightbulb = ({ className = 'w-8 h-8' }: IconProps) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path
      {...stroke}
      d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"
    />
  </svg>
)

export const ICONS = {
  code: { label: 'Code (chevrons)', Component: Code },
  mapPin: { label: 'Map pin', Component: MapPin },
  browser: { label: 'Browser window', Component: Browser },
  mail: { label: 'Envelope', Component: Mail },
  lightbulb: { label: 'Lightbulb', Component: Lightbulb },
} as const

export type IconKey = keyof typeof ICONS

/** Payload `select` options — the CMS never stores markup, only these keys. */
export const iconKeyOptions = (Object.keys(ICONS) as IconKey[]).map((value) => ({
  label: ICONS[value].label,
  value,
}))

export function Icon({ name, className }: { name: string; className?: string }) {
  const entry = ICONS[name as IconKey]
  if (!entry) return null
  const { Component } = entry
  return <Component className={className} />
}
