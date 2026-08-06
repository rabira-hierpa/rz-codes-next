/**
 * Blocks until Postgres accepts TCP connections, or times out.
 *
 * `docker compose up -d` returns as soon as the container starts, which is
 * before Postgres is ready. Without this, anything run immediately after it
 * fails with a bare ECONNREFUSED that looks like a config error.
 */

import { existsSync, readFileSync } from 'node:fs'
import net from 'node:net'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const envPath = path.join(root, '.env')

let uri = process.env.DATABASE_URI
if (!uri && existsSync(envPath)) {
  const m = readFileSync(envPath, 'utf8').match(/^\s*DATABASE_URI\s*=\s*(.*)$/m)
  if (m) uri = m[1].trim().replace(/^["']|["']$/g, '')
}

if (!uri) {
  console.error('wait-for-db: DATABASE_URI is not set (checked env and .env).')
  process.exit(1)
}

const { hostname, port } = new URL(uri)
const p = Number(port || 5432)
const TIMEOUT_MS = 60_000
const started = Date.now()

const probe = () =>
  new Promise<boolean>((resolve) => {
    const socket = new net.Socket()
    const done = (r: boolean) => {
      socket.destroy()
      resolve(r)
    }
    socket.setTimeout(1000)
    socket.once('connect', () => done(true))
    socket.once('timeout', () => done(false))
    socket.once('error', () => done(false))
    socket.connect(p, hostname)
  })

process.stdout.write(`waiting for postgres at ${hostname}:${p} `)

while (Date.now() - started < TIMEOUT_MS) {
  if (await probe()) {
    console.log(`\npostgres ready after ${Math.round((Date.now() - started) / 100) / 10}s`)
    process.exit(0)
  }
  process.stdout.write('.')
  await new Promise((r) => setTimeout(r, 1000))
}

console.error(
  `\nwait-for-db: timed out after ${TIMEOUT_MS / 1000}s.\n` +
    `  cause: nothing is listening on ${hostname}:${p}\n` +
    `  fix:   run \`bun run db:up\` and check \`docker compose ps\` / \`docker compose logs postgres\``,
)
process.exit(1)
