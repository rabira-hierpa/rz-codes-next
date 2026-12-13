import { withPayload } from '@payloadcms/next/withPayload'
import type { NextConfig } from 'next'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(__filename)

const nextConfig: NextConfig = {
  output: 'standalone',
  // blog.rz-codes.com hot-link protection returns 403 for images requested with
  // a referrer it doesn't know (localhost, rzcodes.com), so send none cross-origin.
  async headers() {
    return [{ source: '/:path*', headers: [{ key: 'Referrer-Policy', value: 'same-origin' }] }]
  },
  async redirects() {
    return [
      // The old site served the blog under /blog; it has its own host now.
      { source: '/blog', destination: 'https://blog.rz-codes.com', permanent: true },
      { source: '/favicon.ico', destination: '/logo.svg', permanent: false },
    ]
  },
  images: {
    // Source images rarely change; keep resized copies for a month.
    minimumCacheTTL: 60 * 60 * 24 * 31,
    localPatterns: [
      {
        pathname: '/api/media/file/**',
      },
    ],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'blog.rz-codes.com',
      },
      {
        protocol: 'https',
        hostname: '**.public.blob.vercel-storage.com',
      },
    ],
  },
  webpack: (webpackConfig) => {
    webpackConfig.resolve.extensionAlias = {
      '.cjs': ['.cts', '.cjs'],
      '.js': ['.ts', '.tsx', '.js', '.jsx'],
      '.mjs': ['.mts', '.mjs'],
    }

    return webpackConfig
  },
  turbopack: {
    root: path.resolve(dirname),
  },
}

export default withPayload(nextConfig, { devBundleServerPackages: false })
