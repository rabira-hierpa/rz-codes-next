import { ImageResponse } from 'next/og'
import { readFile } from 'node:fs/promises'
import { join } from 'node:path'

import { SITE_URL } from '@/content/site'

const BRAND_NAME = 'Rabra Hierpa'
/** The brand card (the home page and the default) shows a role line and tagline instead of page copy. */
const BRAND_ROLE = 'Software Engineer & GIS Developer'
const BRAND_TAGLINE = 'Mapping cities · Building applications · Designing experiences'

const clamp = (value: string, max: number) =>
  value.length > max ? `${value.slice(0, max - 1).trimEnd()}...` : value

// Poppins (OFL, see assets/fonts) matches the old site's card. Read once per
// server process; woff is supported by ImageResponse, 500KB bundle cap applies.
// https://nextjs.org/docs/app/api-reference/functions/image-response#custom-fonts
const fontDir = join(process.cwd(), 'assets', 'fonts')
const fonts = Promise.all(
  ([400, 600, 700] as const).map(async (weight) => ({
    name: 'Poppins',
    data: await readFile(join(fontDir, `poppins-latin-${weight}-normal.woff`)),
    style: 'normal' as const,
    weight,
  })),
)

/** Social preview card, in the style of the old site's og-image.png. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const title = clamp(params.get('title') || BRAND_NAME, 70)
  const isBrand = title === BRAND_NAME
  const subtitle = isBrand ? BRAND_ROLE : clamp(params.get('subtitle') || BRAND_ROLE, 120)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          fontFamily: 'Poppins',
          backgroundColor: '#1a1a1a',
          backgroundImage:
            'radial-gradient(circle at 82% 14%, rgba(185,45,40,0.55) 0%, rgba(185,45,40,0) 42%), radial-gradient(circle at 96% 100%, rgba(170,135,25,0.5) 0%, rgba(170,135,25,0) 38%)',
        }}
      >
        <div
          style={{
            width: 14,
            height: '100%',
            backgroundImage: 'linear-gradient(180deg, #f59e0b, #dc2626)',
          }}
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 80px 0 90px',
            width: 1186,
          }}
        >
          <div
            style={{
              fontSize: title.length > 34 ? 62 : 104,
              fontWeight: 700,
              color: '#ffffff',
              lineHeight: 1.1,
              letterSpacing: -2,
            }}
          >
            {title}
          </div>
          <div
            style={{
              fontSize: isBrand ? 44 : 32,
              fontWeight: 400,
              color: '#d4d4d4',
              lineHeight: 1.4,
              marginTop: 12,
            }}
          >
            {subtitle}
          </div>
          <div
            style={{
              width: 120,
              height: 5,
              marginTop: 40,
              borderRadius: 3,
              backgroundImage: 'linear-gradient(90deg, #f59e0b, #dc2626)',
            }}
          />
          {isBrand ? (
            <div style={{ fontSize: 28, fontWeight: 400, color: '#a3a3a3', marginTop: 40 }}>
              {BRAND_TAGLINE}
            </div>
          ) : null}
          <div
            style={{
              fontSize: 32,
              fontWeight: 600,
              color: '#facc15',
              marginTop: isBrand ? 72 : 56,
            }}
          >
            {new URL(SITE_URL).host}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      fonts: await fonts,
      headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' },
    },
  )
}
