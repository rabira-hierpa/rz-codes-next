/**
 * Preflight checks. Runs automatically before `dev` and `seed` (predev/preseed).
 *
 * Every check prints PROBLEM / CAUSE / FIX. The point is that a returning
 * developer never sees a bare `ECONNREFUSED 127.0.0.1:55432` or
 * `relation "apps" does not exist` and has to reverse-engineer what it means.
 *
 * Exits non-zero on the first blocking failure so `bun dev` stops with a useful
 * message instead of a stack trace from deep inside the Payload tree.
 */

import { existsSync, readFileSync, copyFileSync } from 'node:fs'
import net from 'node:net'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')

let failed = false

const ok = (msg: string) => console.log(`  \x1b[32m✓\x1b[0m ${msg}`)
const warn = (msg: string) => console.log(`  \x1b[33m!\x1b[0m ${msg}`)

function fail(problem: string, cause: string, fix: string) {
  failed = true
  console.log(`  \x1b[31m✗ ${problem}\x1b[0m`)
  console.log(`      cause: ${cause}`)
  console.log(`      fix:   ${fix}`)
}

console.log('\nrz-codes-next doctor\n')

// --- 1. Runtime version -----------------------------------------------------
const major = Number(process.versions.node.split('.')[0])
if (Number.isNaN(major)) {
  warn(`could not parse Node version from "${process.versions.node}"`)
} else if (major < 20) {
  fail(
    `Node ${process.versions.node} is too old`,
    'Next 16 and Payload 3 require Node 20 or newer.',
    'Install Node 22 LTS (`nvm install 22 && nvm use`). An .nvmrc is checked in.',
  )
} else if (major % 2 !== 0) {
  warn(
    `Node ${process.versions.node} is an odd-numbered (non-LTS) release. It will probably work, but 22 LTS is what this repo pins in .nvmrc.`,
  )
} else {
  ok(`Node ${process.versions.node}`)
}

// --- 2. .env exists ---------------------------------------------------------
const envPath = path.join(root, '.env')
const envExamplePath = path.join(root, '.env.example')

// CI and hosts inject variables directly, so a missing .env is only a problem
// when the required ones aren't already in the environment.
const injected = Boolean(process.env.PAYLOAD_SECRET && process.env.DATABASE_URI)

if (!existsSync(envPath) && !injected) {
  if (existsSync(envExamplePath)) {
    copyFileSync(envExamplePath, envPath)
    warn('.env was missing — copied from .env.example. Fill in PAYLOAD_SECRET and re-run.')
  }
  fail(
    '.env is missing',
    'Nothing loads DATABASE_URI or PAYLOAD_SECRET without it.',
    'Run `bun run setup`, or `cp .env.example .env` and fill it in.',
  )
}

// Parse .env ourselves — this script runs before Next loads anything.
const env: Record<string, string> = {}
if (existsSync(envPath)) {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*)\s*$/)
    if (m) env[m[1]] = m[2].replace(/^["']|["']$/g, '')
  }
}
// Real environment variables win over .env, as they do with dotenv.
for (const [key, value] of Object.entries(process.env)) {
  if (value !== undefined) env[key] = value
}

// --- 3. Required variables --------------------------------------------------
if (!env.PAYLOAD_SECRET) {
  fail(
    'PAYLOAD_SECRET is empty',
    'Payload signs admin sessions with it; buildConfig throws when it is blank.',
    "Generate one: `openssl rand -hex 32`, then set PAYLOAD_SECRET in .env.",
  )
} else if (env.PAYLOAD_SECRET.length < 32) {
  warn('PAYLOAD_SECRET is shorter than 32 chars. Use `openssl rand -hex 32`.')
} else {
  ok('PAYLOAD_SECRET set')
}

if (!env.DATABASE_URI) {
  fail(
    'DATABASE_URI is empty',
    'The Postgres adapter connects to `undefined` and fails with a confusing driver error.',
    'Set DATABASE_URI in .env — see .env.example for the local docker-compose value.',
  )
} else {
  ok('DATABASE_URI set')
}

if (!env.WPGRAPHQL_URL) {
  warn(
    'WPGRAPHQL_URL is empty — /blog and the homepage "Latest Insights" section will render their empty states. Fine for local work on the portfolio pages.',
  )
}

// --- 4. Is Postgres actually accepting connections? -------------------------
async function probe(host: string, port: number, timeoutMs = 2000): Promise<boolean> {
  return new Promise((resolve) => {
    const socket = new net.Socket()
    const done = (result: boolean) => {
      socket.destroy()
      resolve(result)
    }
    socket.setTimeout(timeoutMs)
    socket.once('connect', () => done(true))
    socket.once('timeout', () => done(false))
    socket.once('error', () => done(false))
    socket.connect(port, host)
  })
}

if (env.DATABASE_URI) {
  let host = ''
  let port = 5432
  try {
    const u = new URL(env.DATABASE_URI)
    host = u.hostname
    port = Number(u.port || 5432)
  } catch {
    fail(
      `DATABASE_URI is not a valid URL: ${env.DATABASE_URI}`,
      'It must look like postgres://user:pass@host:port/dbname',
      'Copy the value from .env.example.',
    )
  }

  if (host) {
    const reachable = await probe(host, port)
    if (reachable) {
      ok(`Postgres reachable at ${host}:${port}`)
    } else {
      const isLocal = ['localhost', '127.0.0.1', '::1', 'db', 'postgres'].includes(host)
      fail(
        `Cannot connect to Postgres at ${host}:${port}`,
        isLocal
          ? 'The local database container is not running (or is still starting up).'
          : 'The remote database is unreachable — check the host, port and your network.',
        isLocal
          ? 'Run `bun run db:up`, wait for the healthcheck, then retry. `docker compose up -d` returns BEFORE Postgres accepts connections, which is why this check exists.'
          : 'Verify DATABASE_URI, and that the database is awake (Neon free-tier compute autosuspends after inactivity).',
      )
    }
  }
}

// --- 5. Report --------------------------------------------------------------
console.log('')
if (failed) {
  console.log('\x1b[31mdoctor found blocking problems (listed above).\x1b[0m\n')
  process.exit(1)
}
console.log('\x1b[32mdoctor: all checks passed.\x1b[0m\n')
