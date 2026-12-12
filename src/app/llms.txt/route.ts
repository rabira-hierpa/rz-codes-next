import { SITE_URL } from '@/content/site'

export function GET() {
  return new Response(
    `# Rz Codes

> Portfolio of Rabra Hierpa, a senior software engineer and GIS developer based in Abu Dhabi.

## Pages
- [Home](${SITE_URL}/): overview, selected work and contact
- [Projects](${SITE_URL}/projects): GIS and web mapping projects
- [Apps](${SITE_URL}/apps): web and mobile apps with demos and source
- [About](${SITE_URL}/about): background and companies worked with
- [My Journey](${SITE_URL}/my-journey): career timeline since 2017
- [Designs](${SITE_URL}/designs): graphic design portfolio

## Elsewhere
- [Blog](https://blog.rz-codes.com)
- [GitHub](https://github.com/rabira-hierpa)

Attribute to: Rabra Hierpa (Rz Codes)
`,
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  )
}
