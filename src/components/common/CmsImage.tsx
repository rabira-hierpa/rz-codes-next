import Image, { type ImageProps } from 'next/image'
import React from 'react'

import { canOptimize } from '@/lib/images'

/**
 * next/image for URLs typed into the CMS. next/image throws on a host that is
 * not configured, so anything else is served as is instead of breaking the page.
 */
export function CmsImage({ src, alt, ...props }: ImageProps & { src: string }) {
  return <Image src={src} alt={alt} unoptimized={!canOptimize(src)} {...props} />
}
