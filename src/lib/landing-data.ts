import { getPayload } from 'payload'
import config from '@payload-config'

import { proof } from '@/content/landing'
import type { LogoTreatment } from '@/components/landing/LogoWall'

const BLOG_POSTS_URL =
  'https://blog.rz-codes.com/wp-json/wp/v2/posts?per_page=3&_embed=wp:featuredmedia&_fields=id,date,link,title,excerpt,_links,_embedded'
const GITHUB_REPOS_URL =
  'https://api.github.com/users/rabira-hierpa/repos?per_page=100&type=owner'

export type LandingBlogPost = {
  id: number
  title: string
  excerpt: string
  href: string
  date: string
  isoDate: string
  image?: {
    src: string
    alt: string
  }
}

export type LandingGitHubRepo = {
  name: string
  description: string
  href: string
  homepage?: string
  stars: number
  forks: number
  language?: string
}

const NAMED_ENTITIES: Record<string, string> = {
  '&amp;': '&',
  '&lt;': '<',
  '&gt;': '>',
  '&quot;': '"',
  '&#039;': "'",
  '&apos;': "'",
  '&nbsp;': ' ',
  '&hellip;': '...',
  '&ndash;': '-',
  '&mdash;': '-',
  '&lsquo;': "'",
  '&rsquo;': "'",
  '&ldquo;': '"',
  '&rdquo;': '"',
}

/** Decode HTML entities, strip tags, and enforce house dash style (no en/em dashes). */
function cleanText(raw: string): string {
  const decoded = raw
    .replace(/<[^>]+>/g, ' ')
    .replace(
      /&(amp|lt|gt|quot|#039|apos|nbsp|hellip|ndash|mdash|lsquo|rsquo|ldquo|rdquo);/g,
      (m) => NAMED_ENTITIES[m] ?? m,
    )
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([0-9a-f]+);/gi, (_, hex) => String.fromCodePoint(parseInt(hex, 16)))

  return decoded
    .replace(/[–—]/g, '-')
    .replace(/\s+/g, ' ')
    .trim()
}

function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text
  const cut = text.slice(0, maxLength).replace(/\s+\S*$/, '')
  return `${cut}...`
}

function formatDate(iso: string): string {
  const parsed = new Date(iso)
  if (Number.isNaN(parsed.getTime())) return ''
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(parsed)
}

function normalizeUrl(url: string | null | undefined): string | undefined {
  const trimmed = url?.trim()
  if (!trimmed) return undefined
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

/**
 * Data the landing page reads from Payload. Copy and curation live in
 * src/content/landing.ts; only the company logos come from the CMS, so a logo
 * changed in /admin (companies collection) shows up here too.
 *
 * If the database is unreachable the proof strip is left out rather than
 * failing the whole page.
 */
export async function getLandingLogos(): Promise<LogoTreatment[]> {
  try {
    const payload = await getPayload({ config })
    const { docs } = await payload.find({
      collection: 'companies',
      where: { name: { in: proof.logos.map((logo) => logo.company) } },
      limit: proof.logos.length,
      depth: 0,
      overrideAccess: false,
    })
    const logoUrlByName = new Map(docs.map((doc) => [doc.name, doc.logoUrl || null]))

    return proof.logos.flatMap((logo) => {
      const src = logoUrlByName.get(logo.company)
      if (!src) return []
      return [
        {
          alt: logo.alt,
          src,
          width: logo.width,
          height: logo.height,
          canvas: logo.canvas,
          className: 'className' in logo ? logo.className : undefined,
        },
      ]
    })
  } catch (error) {
    console.error('[landing] could not load company logos', error)
    return []
  }
}

type WpFeaturedMedia = {
  source_url?: string
  alt_text?: string
}

type WpPost = {
  id: number
  date: string
  link: string
  title?: { rendered?: string }
  excerpt?: { rendered?: string }
  _embedded?: {
    'wp:featuredmedia'?: WpFeaturedMedia[]
  }
}

/** Fetches the latest published posts (with featured cover images) from blog.rz-codes.com. */
export async function getLatestBlogPosts(limit = 3): Promise<LandingBlogPost[]> {
  try {
    const response = await fetch(BLOG_POSTS_URL, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    })
    if (!response.ok) return []

    const posts = (await response.json()) as WpPost[]
    if (!Array.isArray(posts)) return []

    return posts.slice(0, limit).flatMap((post) => {
      const title = cleanText(post.title?.rendered ?? '')
      if (!title || !post.link) return []

      const media = post._embedded?.['wp:featuredmedia']?.[0]
      const imageSrc = media?.source_url?.trim()
      const imageAlt = cleanText(media?.alt_text ?? '') || title

      return [
        {
          id: post.id,
          title,
          excerpt: truncate(cleanText(post.excerpt?.rendered ?? ''), 155),
          href: post.link,
          date: formatDate(post.date),
          isoDate: post.date,
          image: imageSrc ? { src: imageSrc, alt: imageAlt } : undefined,
        },
      ]
    })
  } catch (error) {
    console.error('[landing] could not load blog posts', error)
    return []
  }
}

type GitHubRepo = {
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  forks_count: number
  language: string | null
  fork: boolean
  archived: boolean
}

async function fetchLiveGitHubRepos(): Promise<GitHubRepo[]> {
  try {
    const headers: Record<string, string> = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'rz-codes-next',
    }
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`
    }

    const response = await fetch(GITHUB_REPOS_URL, {
      headers,
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(4000),
    })
    if (!response.ok) return []

    const repos = (await response.json()) as GitHubRepo[]
    return Array.isArray(repos) ? repos : []
  } catch (error) {
    console.error('[landing] could not load GitHub repositories', error)
    return []
  }
}

/**
 * Loads featured GitHub repos configured in Payload (`github-repos` collection),
 * enriched with live star and fork counts from GitHub. Falls back to live
 * top-starred repos if none are configured in Payload yet.
 */
export async function getTopStarredRepos(limit = 4): Promise<LandingGitHubRepo[]> {
  const [cmsDocs, liveRepos] = await Promise.all([
    (async () => {
      try {
        const payload = await getPayload({ config })
        const { docs } = await payload.find({
          collection: 'github-repos',
          where: { featured: { equals: true } },
          sort: 'order',
          limit,
          depth: 0,
          overrideAccess: false,
        })
        return docs
      } catch (error) {
        console.error('[landing] could not load github-repos from Payload', error)
        return []
      }
    })(),
    fetchLiveGitHubRepos(),
  ])

  const liveByName = new Map(liveRepos.map((repo) => [repo.name.toLowerCase(), repo]))

  if (cmsDocs.length > 0) {
    return cmsDocs.map((doc) => {
      const key = doc.name.split('/').pop()?.toLowerCase() ?? doc.name.toLowerCase()
      const live = liveByName.get(key)

      return {
        name: doc.name,
        description: truncate(
          cleanText(doc.description || live?.description || 'Open-source repository on GitHub.'),
          150,
        ),
        href: doc.repoUrl,
        homepage: normalizeUrl(doc.homepage || live?.homepage),
        stars: live?.stargazers_count ?? doc.stars ?? 0,
        forks: live?.forks_count ?? doc.forks ?? 0,
        language: doc.language || live?.language || undefined,
      }
    })
  }

  return liveRepos
    .filter((repo) => !repo.fork && !repo.archived && repo.stargazers_count > 0)
    .sort((a, b) => b.stargazers_count - a.stargazers_count || b.forks_count - a.forks_count)
    .slice(0, limit)
    .map((repo) => ({
      name: repo.name,
      description: truncate(cleanText(repo.description ?? 'Open-source repository on GitHub.'), 150),
      href: repo.html_url,
      homepage: normalizeUrl(repo.homepage),
      stars: repo.stargazers_count,
      forks: repo.forks_count,
      language: repo.language ?? undefined,
    }))
}
