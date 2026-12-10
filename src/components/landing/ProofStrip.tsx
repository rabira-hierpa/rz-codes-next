import React from 'react'

import { proof } from '@/content/landing'

import { LogoWall, type LogoTreatment } from './LogoWall'

/** Employers and clients, straight under the hero, before any claim is made. */
export function ProofStrip({ logos }: { logos: LogoTreatment[] }) {
  if (logos.length === 0) return null

  return (
    <section aria-labelledby="proof-title">
      <div className="mx-auto max-w-6xl border-y border-black/[0.08] py-10 dark:border-white/10 md:py-12">
        <h2
          id="proof-title"
          className="text-center text-sm font-medium text-neutral-600 dark:text-neutral-400"
        >
          {proof.label}
        </h2>
        <div className="mt-8">
          <LogoWall logos={logos} labelledBy="proof-title" />
        </div>
      </div>
    </section>
  )
}
