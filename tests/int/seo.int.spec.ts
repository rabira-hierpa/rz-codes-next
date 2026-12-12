// @vitest-environment node
import { describe, expect, it } from 'vitest'

import { SITE_URL } from '@/content/site'
import { pageMetadata, slugify } from '@/lib/seo'
import { shareTargets } from '@/lib/share'

describe('pageMetadata', () => {
  it('sets canonical, Open Graph and a large Twitter card', () => {
    const meta = pageMetadata({ title: 'Apps | Rz Codes', description: 'All apps', path: '/apps' })
    expect(meta.alternates?.canonical).toBe('/apps')
    expect(meta.openGraph).toMatchObject({ url: `${SITE_URL}/apps` })
    expect(meta.twitter).toMatchObject({ card: 'summary_large_image' })
    expect(JSON.stringify(meta.openGraph?.images)).toContain('/og?title=Apps')
  })

  it('uses the supplied image instead of a generated card', () => {
    const image = { url: 'https://example.com/a.png', alt: 'A' }
    const meta = pageMetadata({ title: 'A', description: 'B', path: '/a', image })
    expect(meta.openGraph?.images).toEqual([image])
  })
})

describe('sharing', () => {
  it('slugifies app titles', () => {
    expect(slugify('KS/Aux')).toBe('ks-aux')
    expect(slugify('Bridger.Live')).toBe('bridger-live')
  })

  it('encodes the URL and text into every share link', () => {
    const targets = shareTargets('https://rzcodes.com/apps?app=nota#app-nota', 'Nota & more')
    expect(targets.map((t) => t.name)).toEqual([
      'X',
      'LinkedIn',
      'Facebook',
      'WhatsApp',
      'Telegram',
      'Email',
    ])
    for (const { href } of targets) expect(href).not.toContain('#app-nota')
  })
})
