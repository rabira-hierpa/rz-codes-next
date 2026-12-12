import { ImageResponse } from 'next/og'

import { SITE_URL } from '@/content/site'

const clamp = (value: string, max: number) =>
  value.length > max ? `${value.slice(0, max - 1).trimEnd()}...` : value

/** Social preview card, in the style of the old site's og-image.png. */
export function GET(request: Request) {
  const params = new URL(request.url).searchParams
  const title = clamp(params.get('title') || 'Rabra Hierpa', 70)
  const subtitle = clamp(params.get('subtitle') || 'Software Engineer and GIS Developer', 120)

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          backgroundColor: '#1b1b1b',
          backgroundImage:
            'radial-gradient(circle at 84% 22%, rgba(230,35,30,0.55), transparent 32%), radial-gradient(circle at 96% 82%, rgba(250,204,21,0.45), transparent 34%)',
        }}
      >
        <div
          style={{
            width: 14,
            height: '100%',
            backgroundImage: 'linear-gradient(180deg, #e6231e, #facc15)',
          }}
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            padding: '0 80px',
            width: 1080,
          }}
        >
          <div style={{ fontSize: title.length > 34 ? 62 : 84, color: '#f4f4f4', lineHeight: 1.1 }}>
            {title}
          </div>
          <div
            style={{
              width: 132,
              height: 6,
              margin: '34px 0',
              backgroundImage: 'linear-gradient(90deg, #e6231e, #facc15)',
            }}
          />
          <div style={{ fontSize: 32, color: '#c7cbd1', lineHeight: 1.4 }}>{subtitle}</div>
          <div style={{ fontSize: 34, color: '#facc15', marginTop: 48 }}>
            {new URL(SITE_URL).host}
          </div>
        </div>
      </div>
    ),
    {
      width: 1200,
      height: 630,
      headers: { 'Cache-Control': 'public, max-age=86400, stale-while-revalidate=604800' },
    },
  )
}
