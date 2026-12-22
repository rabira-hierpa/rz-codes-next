import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

/**
 * Site-wide Open Graph image (also reused as the Twitter card image, see
 * twitter-image.tsx). Next.js picks this file up by convention and adds the
 * og:image / og:image:width / og:image:height / og:image:type / og:image:alt
 * tags to every page under the (frontend) route group.
 * Docs: https://nextjs.org/docs/app/api-reference/file-conventions/metadata/opengraph-image
 *
 * Rendered at build time (no request-time APIs are used), so it costs nothing
 * per request. Pages that need their own card can add an opengraph-image in
 * their own segment, which takes precedence.
 */

export const alt = 'Rabra Hierpa: Software Engineer & GIS Developer (rzcodes.com)'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const fontDir = join(process.cwd(), 'assets', 'fonts')

export default async function Image() {
  const [regular, semibold, bold] = await Promise.all([
    readFile(join(fontDir, 'poppins-latin-400-normal.woff')),
    readFile(join(fontDir, 'poppins-latin-600-normal.woff')),
    readFile(join(fontDir, 'poppins-latin-700-normal.woff')),
  ])

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          position: 'relative',
          fontFamily: 'Poppins',
          color: '#ffffff',
          backgroundColor: '#1a1a1a',
          // Red glow top-right, gold glow bottom-right, as on the Gatsby card.
          backgroundImage:
            'radial-gradient(circle at 82% 14%, rgba(185, 45, 40, 0.55) 0%, rgba(185, 45, 40, 0) 42%), radial-gradient(circle at 96% 100%, rgba(170, 135, 25, 0.5) 0%, rgba(170, 135, 25, 0) 38%)',
        }}
      >
        {/* Orange accent strip on the left edge */}
        <div
          style={{
            position: 'absolute',
            left: 0,
            top: 0,
            width: 14,
            height: '100%',
            backgroundImage: 'linear-gradient(180deg, #f59e0b 0%, #dc2626 100%)',
          }}
        />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            height: '100%',
            padding: '0 96px 0 104px',
          }}
        >
          <div style={{ fontSize: 104, fontWeight: 700, lineHeight: 1.1, letterSpacing: -2 }}>
            Rabra Hierpa
          </div>
          <div style={{ fontSize: 44, fontWeight: 400, color: '#d4d4d4', marginTop: 12 }}>
            Software Engineer &amp; GIS Developer
          </div>

          <div
            style={{
              width: 120,
              height: 5,
              marginTop: 40,
              borderRadius: 3,
              backgroundImage: 'linear-gradient(90deg, #f59e0b 0%, #dc2626 100%)',
            }}
          />

          <div style={{ fontSize: 28, fontWeight: 400, color: '#a3a3a3', marginTop: 40 }}>
            Mapping cities · Building applications · Designing experiences
          </div>

          <div style={{ fontSize: 32, fontWeight: 600, color: '#facc15', marginTop: 72 }}>
            rzcodes.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: 'Poppins', data: regular, style: 'normal', weight: 400 },
        { name: 'Poppins', data: semibold, style: 'normal', weight: 600 },
        { name: 'Poppins', data: bold, style: 'normal', weight: 700 },
      ],
    },
  )
}
