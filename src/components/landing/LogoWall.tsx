import Image from 'next/image'
import React from 'react'

export type LogoTreatment = {
  /** Display name, used as alt text. Overrides typos in the CMS name. */
  alt: string
  src: string
  width: number
  height: number
  /**
   * `light` = dark artwork on a white canvas, or transparent artwork with white
   *           details that must stay knocked out (Excellerent).
   * `dark`  = light artwork on a black square (Softpositive, Teknika).
   * `transparent` = transparent artwork with no white details (WRI, Ethiopian):
   *           every opaque pixel becomes ink, so pale colours (yellow) survive.
   * The filters below turn all three into a single-colour mark that matches the
   * theme, and the blend mode drops any canvas into the page background.
   */
  canvas: 'light' | 'dark' | 'transparent'
  /** Extra classes, e.g. a scale-up for artwork with heavy built-in padding. */
  className?: string
}

/*
 * brightness(.6) contrast(5) is a soft threshold: white canvas stays exactly
 * white ((.6 - .5) * 5 + .5 = 1) while anything darker than ~70% grey goes
 * near black, so colour logos and white-on-black marks end up as the same
 * solid one-colour mark. Tailwind applies brightness and contrast before
 * grayscale and invert, which is the order this relies on.
 */
const threshold = 'brightness-[.6] contrast-[5] grayscale'

const canvasClasses: Record<LogoTreatment['canvas'], string> = {
  light: `${threshold} mix-blend-multiply dark:invert dark:mix-blend-screen`,
  dark: `${threshold} invert mix-blend-multiply dark:invert-0 dark:mix-blend-screen`,
  transparent: 'brightness-0 dark:invert',
}

/**
 * Logos only, no names or links (they would send visitors away from the page).
 *
 * The list is `isolate` with the page background colour painted on it, so the
 * blend modes always mix with that colour, even when an ancestor creates a
 * stacking context (an animation, a transform) that would otherwise blend the
 * logos against transparency and bring their white canvases back.
 */
export function LogoWall({ logos, labelledBy }: { logos: LogoTreatment[]; labelledBy: string }) {
  if (logos.length === 0) return null

  return (
    <ul
      aria-labelledby={labelledBy}
      className="isolate grid grid-cols-2 items-center gap-x-8 gap-y-10 bg-background-light dark:bg-background-dark sm:grid-cols-3 lg:grid-cols-6"
    >
      {logos.map((logo) => (
        <li key={logo.alt} className="flex h-12 items-center justify-center overflow-hidden">
          <Image
            src={logo.src}
            alt={logo.alt}
            width={logo.width}
            height={logo.height}
            sizes="160px"
            className={`h-full w-auto max-w-[9rem] object-contain opacity-60 ${canvasClasses[logo.canvas]} ${logo.className ?? ''}`}
          />
        </li>
      ))}
    </ul>
  )
}
