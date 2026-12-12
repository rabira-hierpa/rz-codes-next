import { CONTACT, SITE_URL } from '@/content/site'

const person = `${SITE_URL}/#person`

export const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      url: SITE_URL,
      name: 'Rz Codes',
      inLanguage: 'en',
      publisher: { '@id': person },
    },
    {
      '@type': 'Person',
      '@id': person,
      name: 'Rabra Hierpa',
      alternateName: ['Rabira Hierpa', 'Rz Codes'],
      url: SITE_URL,
      jobTitle: 'Senior Software Engineer',
      sameAs: [CONTACT.linkedin, CONTACT.github, CONTACT.twitter, CONTACT.youtube],
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Addis Ababa University' },
      address: { '@type': 'PostalAddress', addressLocality: 'Abu Dhabi', addressCountry: 'AE' },
      knowsAbout: [
        'TypeScript',
        'React',
        'Next.js',
        'Node.js',
        'PostgreSQL',
        'Mapbox',
        'Deck.gl',
        'Web mapping',
        'ArcGIS',
        'Python',
      ],
    },
  ],
}

export const breadcrumbs = (name: string, path: string) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
    { '@type': 'ListItem', position: 2, name, item: `${SITE_URL}${path}` },
  ],
})
