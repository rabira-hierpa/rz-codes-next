import { getPayload } from 'payload'
import config from '@payload-config'

/**
 * Placeholder home page.
 *
 * Its only job right now is to prove the stack is wired end to end: Next
 * renders, Payload's Local API connects to Postgres, and Tailwind + the theme
 * variables compile. The real Hero/Expertise/Projects/Insights sections replace
 * this during the component port.
 */
export const dynamic = 'force-static'
export const revalidate = 3600

export default async function HomePage() {
  let dbStatus: string
  let userCount: number | null = null

  try {
    const payload = await getPayload({ config })
    const { totalDocs } = await payload.count({ collection: 'users' })
    userCount = totalDocs
    dbStatus = 'connected'
  } catch (err) {
    dbStatus = err instanceof Error ? err.message : 'unknown error'
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-20 space-y-8">
      <div className="space-y-2">
        <p className="text-lg text-gray-600 dark:text-gray-400 font-mono">&gt; Hello, I&apos;m</p>
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 dark:text-white">
          Rabra Hierpa
        </h1>
      </div>

      <p className="bg-gradient-to-r from-primary-600 to-secondary-600 dark:from-primary-400 dark:to-secondary-400 bg-clip-text text-transparent text-2xl font-bold">
        Gradient + dark mode + theme variables all compiling.
      </p>

      <div className="rounded-lg border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark p-6 space-y-2">
        <h2 className="font-semibold text-text-light dark:text-text-dark">Stack check</h2>
        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
          <li>Next.js: rendering this page</li>
          <li>Tailwind: this box is styled</li>
          <li>
            Payload / Postgres:{' '}
            {dbStatus === 'connected' ? (
              <span className="text-green-600 dark:text-green-400">
                connected ({userCount} user{userCount === 1 ? '' : 's'})
              </span>
            ) : (
              <span className="text-primary-600 dark:text-primary-400">{dbStatus}</span>
            )}
          </li>
        </ul>
        <p className="text-sm text-gray-600 dark:text-gray-400 pt-2">
          Admin panel: <code className="font-mono">/admin</code>
        </p>
      </div>
    </div>
  )
}
