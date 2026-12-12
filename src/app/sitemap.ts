import type { MetadataRoute } from 'next'

import { SITE_URL } from '@/content/site'

export default function sitemap(): MetadataRoute.Sitemap {
  const page = (path: string, priority: number) => ({
    url: `${SITE_URL}${path}`,
    changeFrequency: 'weekly' as const,
    priority,
  })

  return [
    page('', 1),
    page('/projects', 0.9),
    page('/apps', 0.9),
    page('/about', 0.8),
    page('/my-journey', 0.7),
    page('/designs', 0.6),
  ]
}
