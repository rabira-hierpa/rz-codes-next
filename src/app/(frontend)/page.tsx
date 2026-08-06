/**
 * Placeholder home page.
 *
 * Proves Next + Tailwind + theme variables compile. Deliberately does NOT
 * query Payload — `force-static` is load-bearing for the port (visitors must
 * never hit Neon on the request path). Real sections replace this during the
 * component port and use tagged Local API reads + afterChange revalidation.
 */
export const dynamic = 'force-static'
export const revalidate = 3600

export default function HomePage() {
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
          <li>Payload admin: <code className="font-mono">/admin</code></li>
        </ul>
      </div>
    </div>
  )
}
