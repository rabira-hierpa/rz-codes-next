/**
 * Landing page copy and curation.
 *
 * Every fact here comes from scripts/seed-data (work-experience.json,
 * featured-projects.json, apps.json, about.json) or the existing site. Do not add
 * numbers, clients or claims that are not in that data.
 *
 * Copy rules: no em or en dashes (use "-" for ranges), one CTA label per intent.
 * Keep jargon (file formats, library names) concise in summary, role and result
 * so both HR managers and technical founders can scan every case study quickly.
 */

import type { StaticImageData } from 'next/image'

// Contact details and CTA labels are site-wide; see src/content/site.ts.
export { CONTACT, CTA, SITE_URL, contact } from './site'

export const meta = {
  title: 'Rabra Hierpa | Senior Software Engineer for Map-Heavy Web Apps | Rz Codes',
  description:
    'Rabra Hierpa is a senior software engineer building production web and map-heavy applications with TypeScript, React, Next.js and Mapbox. Creator of Dandii and engineer behind SoundSite, SoundSurfer and WRI web tools.',
}

export const hero = {
  name: 'Rabra Hierpa',
  role: 'Senior Software Engineer',
  headline: 'I build map-heavy web apps end to end.',
  // 20 words max (hero stack rule)
  subtext:
    'Shipping TypeScript, React and Next.js applications since 2017, from real-time 3D map platforms to AI-assisted spatial tools in Abu Dhabi.',
  /**
   * Uses src/assets/landing/dandii-home.webp (1600x900), a local static capture of
   * dandii.app so Largest Contentful Paint stays local with a blur placeholder.
   */
  image: {
    alt: "Dandii's home page showing the headline 'All of Addis Ababa's transit, on a single map' beside a live route diagram and a city transit photo.",
    caption:
      'Dandii (dandii.app), a full-stack public transit web app I built end to end with Next.js, TypeScript and PostgreSQL across 447 Addis Ababa routes.',
  },
}

export const proof = {
  label: 'Software engineered for',
  /**
   * Keyed by the `companies` collection name; logo URLs come from Payload.
   * width/height are the intrinsic sizes of those files (aspect ratio only).
   * Every company here is an employer or client in work-experience.json.
   */
  logos: [
    { company: 'World Resources Institute', alt: 'World Resources Institute', canvas: 'transparent', width: 350, height: 150, className: 'scale-[1.25]' },
    { company: 'Ethiopian Airlines', alt: 'Ethiopian Airlines', canvas: 'transparent', width: 3000, height: 2000, className: 'scale-[1.45]' },
    { company: 'Softpositive', alt: 'Softpositive', canvas: 'dark', width: 170, height: 170, className: 'scale-90' },
    { company: 'Excellerent Solutions', alt: 'Excellerent Solutions', canvas: 'light', width: 1168, height: 500 },
    { company: 'Teknika Corp', alt: 'Teknika', canvas: 'dark', width: 170, height: 170, className: 'scale-90' },
    { company: 'Integeration Consultant', alt: 'Integration Consulting Group', canvas: 'light', width: 230, height: 171 },
  ],
} as const

export type CaseStudyLink = { label: string; href: string; kind: 'live' | 'code' | 'paper' | 'internal' }

export type CaseStudy = {
  id: string
  context: string
  title: string
  summary: string
  role: string
  result: string
  stack: string[]
  links: CaseStudyLink[]
  /** Rendered with `fill`, so the frame sets the size: no width or height needed. */
  image?: {
    src: string | StaticImageData
    alt: string
    /** `contain` for maps or charts that must not be cropped; default `cover`. */
    fit?: 'cover' | 'contain'
    position?: 'top' | 'center'
  }
  metrics?: { value: string; label: string }[]
  /** Short caption shown above the metrics panel. */
  metricsLabel?: string
}

export const work = {
  heading: 'Selected work',
  intro:
    'Production web applications where interactive maps, 3D spatial modeling and real-time data power the core user experience.',
  caseStudies: [
    {
      id: 'soundsite',
      context: 'Softpositive · Location intelligence SaaS',
      title: 'SoundSite, real-time 3D noise impact modeling',
      // Sources: apps.json (SoundSite) and work-experience.json (Softpositive, 2022 - 2025).
      summary:
        'Predicts construction and infrastructure noise across nearby communities using 3D acoustic modeling on an interactive map, updating impact levels in real time as project plans change.',
      role: 'Engineered interactive map workflows, real-time monitoring views and responsive React interfaces as a Senior Software Engineer at Softpositive.',
      result:
        'Live commercial SaaS at soundsite.io that lets project teams test layout changes in the browser without waiting on manual consultant re-modeling.',
      stack: ['React', 'Mapbox', 'Firebase', 'Material UI'],
      links: [{ label: 'Open SoundSite', href: 'https://www.soundsite.io/', kind: 'live' }],
      image: {
        src: 'https://blog.rz-codes.com/wp-content/uploads/2022/11/soundsite.png',
        alt: 'SoundSite web application showing 3D acoustic noise impact modeling over an interactive city map.',
        position: 'top',
      },
    },
    {
      id: 'dandii',
      context: 'Independent product · Open source',
      title: 'Dandii, a city-wide transit planner for Addis Ababa',
      // Sources: apps.json, dandii.app ("447 routes", "5 operators", "2,000+ stops", "official GTFS data")
      // and the GitHub repo (TypeScript; 188 of 189 commits).
      summary:
        'Unifies Anbessa and Sheger buses, light rail and minibus taxis on one live map so riders can search routes, check fares and plan trips across the city.',
      role: 'Built the product end to end, from the Next.js and TypeScript map interface to the PostgreSQL schema, Prisma ORM layer and GTFS feed pipeline.',
      result: 'Live in production at dandii.app with the full TypeScript codebase public on GitHub.',
      stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'GTFS'],
      metricsLabel: 'Unified Addis Ababa GTFS network',
      metrics: [
        { value: '447', label: 'transit routes' },
        { value: '2,000+', label: 'mapped stops' },
        { value: '5', label: 'operators' },
      ],
      links: [
        { label: 'Open Dandii', href: 'https://www.dandii.app/', kind: 'live' },
        { label: 'View the code', href: 'https://github.com/rabira-hierpa/dandii', kind: 'code' },
      ],
    },
    {
      id: 'soundsurfer',
      context: 'Softpositive · Spatial engineering SaaS',
      title: 'SoundSurfer, visual sound calculation for consultants',
      // Sources: apps.json (SoundSurfer) and work-experience.json (Softpositive).
      summary:
        'Replaces complex acoustic spreadsheets with an interactive workspace where consultants drag, drop and connect sound elements on a map-backed canvas with notes and images.',
      role: 'Built the drag-and-drop node modeling UI, Mapbox spatial integration and real-time Firebase state synchronization.',
      result: 'Shipped to production at soundsurfer.io as a browser-based modeling tool built for acoustic consultants.',
      stack: ['React', 'Mapbox', 'Firebase', 'Material UI'],
      links: [{ label: 'Open SoundSurfer', href: 'https://www.soundsurfer.io/', kind: 'live' }],
      image: {
        src: 'https://blog.rz-codes.com/wp-content/uploads/2024/03/Screenshot-2024-03-28-at-4.50.55-in-the-afternoon.png',
        alt: 'SoundSurfer web application interface for building connected acoustic models without spreadsheets.',
        position: 'top',
      },
    },
    {
      id: 'sixteen-cities',
      context: 'World Resources Institute · Web application',
      title: 'Interactive transit access explorer for 16 African cities',
      // Sources: featured-projects.json (16-cities) and work-experience.json (WRI, 2024).
      summary:
        'A multi-city web mapping application that visualizes public transport coverage, travel-time matrices and underserved neighborhoods across 16 major African capitals.',
      role: 'Built the React and Mapbox web explorer, developed companion ArcGIS web apps, and processed the GTFS and Conveyal datasets powering all 16 cities.',
      result:
        'Live at 16cities.netlify.app for urban planners and transport authorities, supporting published WRI technical notes.',
      stack: ['React', 'Mapbox', 'ArcGIS', 'Python', 'GTFS', 'Conveyal'],
      links: [
        { label: 'Explore the live app', href: 'https://16cities.netlify.app/', kind: 'live' },
        { label: 'City-by-city maps', href: '/projects', kind: 'internal' },
      ],
      image: {
        src: 'https://blog.rz-codes.com/wp-content/uploads/2025/10/16-cities-thumbnail.png',
        alt: 'Map of Africa highlighting the 16 study cities in the interactive transit accessibility explorer, including Addis Ababa, Kinshasa, Kampala and Alexandria.',
        fit: 'contain',
      },
    },
  ] satisfies CaseStudy[],
  more: [
    { label: 'Browse all 19 web and mobile apps', href: '/apps' },
    { label: 'Spatial and AI research projects', href: '/projects' },
    { label: 'Explore open-source code on GitHub', href: 'https://github.com/rabira-hierpa' },
  ],
}

export const skills = {
  heading: 'Core skills',
  intro:
    'Full-stack TypeScript and React engineering, specialized in interactive web mapping, scalable APIs and applied AI.',
  groups: [
    {
      title: 'Frontend engineering',
      summary: 'Production React and Next.js applications with strict TypeScript, state management and automated tests.',
      items: [
        'TypeScript',
        'React',
        'Next.js',
        'Redux',
        'Tailwind CSS',
        'Material UI',
        'React Native',
        'Jest',
        'React Testing Library',
      ],
    },
    {
      title: 'Web mapping and 3D spatial UI',
      summary: 'Interactive 2D and 3D browser maps that render complex spatial datasets smoothly.',
      items: ['Mapbox', 'Deck.gl', 'Kepler.gl', 'Leaflet', 'ArcGIS and ESRI', 'PostGIS', 'GTFS', 'OpenStreetMap'],
    },
    {
      title: 'Backend, APIs and delivery',
      summary: 'Services, relational databases, monorepos and CI/CD pipelines that keep releases predictable.',
      items: [
        'Node.js',
        'NestJS',
        'PostgreSQL',
        'Prisma',
        'Redis',
        'Firebase',
        'Ruby on Rails',
        'Nx monorepos',
        'GitLab CI/CD',
        'Azure DevOps',
      ],
    },
    {
      title: 'AI and cloud data pipelines',
      summary: 'LLM agent workflows inside mapping apps, serverless data processing and PyTorch forecasting models.',
      items: ['LLM agent workflows', 'Python', 'BigQuery', 'Cloud Functions', 'PyTorch', 'Vision Transformers'],
    },
  ],
}

export const experience = {
  heading: 'Experience',
  intro: 'Shipping production web, mobile and map-heavy software since 2017 across SaaS teams and global organizations.',
  roles: [
    {
      period: '2025 - Present',
      title: 'Senior Frontend Software Engineer',
      org: 'Confidential employer',
      place: 'Abu Dhabi, UAE',
      summary:
        'Building AI-assisted web mapping features, integrating LLM agent workflows and custom UI into enterprise ESRI applications.',
    },
    {
      period: '2022 - 2025',
      title: 'Senior Software Engineer',
      org: 'Softpositive',
      place: 'Remote',
      summary:
        'Architected real-time monitoring and 3D spatial platforms with Next.js, React, Mapbox, Deck.gl and Kepler.gl, backed by Firebase, BigQuery, GCP ML forecasting and Nx monorepo CI/CD.',
    },
    {
      period: '2021 - 2023',
      title: 'Software Engineer, then Senior Software Engineer',
      org: 'Excellerent Solutions',
      place: 'Remote',
      summary:
        'Delivered four web apps, Chrome extensions and SDKs in React, TypeScript, React Native, NestJS, PostgreSQL and Redis. Led CI/CD automation as team lead and cut system failure rates by 75% via load testing.',
    },
    {
      period: '2018 - 2019, 2024',
      title: 'GIS Developer, later Research Consultant',
      org: 'World Resources Institute',
      place: 'Addis Ababa and remote',
      summary:
        'Built web-based mapping apps, maintained the Digital Transport for Africa site, supported the AddisMap mobile app, and returned in 2024 to build ArcGIS and web tools for the 16-city transit accessibility study.',
    },
    {
      period: '2018 - 2020',
      title: 'Software Engineer',
      org: 'Med Innovations',
      place: 'Addis Ababa',
      summary:
        'Developed multi-table reservation workflows, state management, an admin reporting dashboard and Jest UI tests for a restaurant platform in React and LoopBack.',
    },
    {
      period: '2017 - 2018',
      title: 'Junior Software Engineer',
      org: 'Ethiopian Airlines',
      place: 'Addis Ababa',
      summary: 'Built and deployed the cross-platform mobile app for the Ethiopian e-VISA system using Xamarin, C# and ASP.NET.',
    },
  ],
  /** Accounts for the remaining logos in the proof strip plus open-source ML research. */
  also: 'Also Senior Software Engineer (contract) at Teknika Corporation (React, Redux, monorepo consolidation and Azure DevOps CI/CD, 2022) and freelance spatial developer for Integration Consulting Group (2021).',
  education: {
    title: 'MSc in Computer Science, Data and Web Engineering',
    org: 'Addis Ababa University',
    note: 'Thesis: MRH-ViT PyTorch vision transformer for satellite locust outbreak prediction (82.87% accuracy, 950K parameters).',
    links: [
      {
        label: 'Read the thesis',
        href: 'https://blog.rz-codes.com/wp-content/uploads/2025/10/Final-MRH-ViT-Thesis-Print.pdf',
        kind: 'paper' as const,
      },
      { label: 'View PyTorch code', href: 'https://github.com/rabira-hierpa/LAMP', kind: 'code' as const },
    ],
  },
  more: { label: 'Full career history', href: '/my-journey' },
}
