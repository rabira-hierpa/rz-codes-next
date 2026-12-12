import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import path from 'path'
import { buildConfig } from 'payload'
import { fileURLToPath } from 'url'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Apps } from './collections/Apps'
import { Projects } from './collections/Projects'
import { Designs } from './collections/Designs'
import { Companies } from './collections/Companies'
import { WorkExperience } from './collections/WorkExperience'
import { Expertise } from './collections/Expertise'
import { GitHubRepos } from './collections/GitHubRepos'
import { migrations } from './migrations'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

/**
 * Media storage switches on the presence of a Vercel Blob token.
 *
 * Without this, local uploads fail outright for anyone who does not have a
 * cloud account — which is the whole point of `bun run setup` being one
 * command. Absent token => Payload's built-in local-disk adapter.
 */
const storagePlugins = process.env.BLOB_READ_WRITE_TOKEN
  ? [
      vercelBlobStorage({
        collections: { [Media.slug]: true },
        token: process.env.BLOB_READ_WRITE_TOKEN,
      }),
    ]
  : []

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: '— Rz Codes',
    },
  },

  /**
   * Collections and globals are added here as they are built. Order controls
   * the admin sidebar; `admin.group` on each one buckets them into
   * Pages / Content / Settings so eight globals do not land in a flat list.
   *
   * TODO(port) — globals still to come, per the plan:
   *   siteSettings, navigation, contactSection, homePage, aboutPage,
   *   journeyPage, projectsPage, appsPage, designsPage, notFoundPage
   */
  collections: [Apps, Projects, Designs, Companies, WorkExperience, Expertise, GitHubRepos, Media, Users],
  globals: [],

  editor: lexicalEditor(),

  secret: process.env.PAYLOAD_SECRET || '',

  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },

  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URI || '',
    },
    /**
     * Drizzle "push" mode syncs schema automatically in development.
     *
     * It is disabled outside development on purpose: production must only ever
     * receive committed migrations (`bun run migrate:create` -> review the SQL
     * -> commit -> `bun run ci` runs `payload migrate && next build`).
     *
     * Mixing push and migrations against the same database is how you end up
     * with a production schema that no migration file describes.
     */
    push: process.env.NODE_ENV === 'development',
    prodMigrations: migrations,
  }),

  sharp,

  plugins: [...storagePlugins],
})
