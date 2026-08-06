/**
 * One-command setup: `bun install && bun run setup` should end with a running,
 * seeded site and a working admin login.
 *
 * Deliberately idempotent — safe to re-run. It never overwrites an existing
 * .env value.
 */

import { execSync } from 'node:child_process'
import { copyFileSync, existsSync, readFileSync, writeFileSync } from 'node:fs'
import { randomBytes } from 'node:crypto'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const envPath = path.join(root, '.env')
const examplePath = path.join(root, '.env.example')

const run = (cmd: string) => {
  console.log(`\n$ ${cmd}`)
  execSync(cmd, { cwd: root, stdio: 'inherit' })
}

console.log('\nrz-codes-next setup\n')

// 1. .env
if (!existsSync(envPath)) {
  copyFileSync(examplePath, envPath)
  console.log('  created .env from .env.example')
} else {
  console.log('  .env already exists — leaving it alone')
}

// 2. PAYLOAD_SECRET — generate only if blank
let env = readFileSync(envPath, 'utf8')
if (/^PAYLOAD_SECRET=\s*$/m.test(env)) {
  env = env.replace(/^PAYLOAD_SECRET=\s*$/m, `PAYLOAD_SECRET=${randomBytes(32).toString('hex')}`)
  writeFileSync(envPath, env)
  console.log('  generated PAYLOAD_SECRET')
} else {
  console.log('  PAYLOAD_SECRET already set')
}

// 3. Database
run('docker compose up -d')
run('bun run scripts/wait-for-db.ts')

// 4. Schema + content
run('bun run migrate')
run('bun run seed')

console.log(`
Setup complete.

  bun run dev      then open http://localhost:3000
  /admin           log in with SEED_ADMIN_EMAIL / SEED_ADMIN_PASSWORD from .env

If anything looks wrong, run \`bun run doctor\` — it prints problem, cause and fix
for each check.
`)
