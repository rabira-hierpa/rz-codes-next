import type { MetadataRoute } from 'next'

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Rz Codes - Rabra Hierpa',
    short_name: 'Rz Codes',
    start_url: '/',
    display: 'standalone',
    background_color: '#1b1b1b',
    theme_color: '#1b1b1b',
    icons: [{ src: '/logo.svg', sizes: 'any', type: 'image/svg+xml' }],
  }
}
