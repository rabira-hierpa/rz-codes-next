'use client'

import dynamic from 'next/dynamic'

/**
 * Client-only wrapper for Globe component
 * Prevents SSR issues with WebGL canvas rendering
 */
export const ClientOnlyGlobe = dynamic(
  () => import('./Globe').then((mod) => ({ default: mod.Globe })),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex items-center justify-center"
        style={{ minHeight: '400px' }}
      >
        <div className="text-gray-400 dark:text-gray-600 animate-pulse">
          Loading globe...
        </div>
      </div>
    ),
  },
)
