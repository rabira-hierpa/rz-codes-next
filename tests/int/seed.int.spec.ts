import { getPayload, type Payload } from 'payload'
import config from '@/payload.config'
import { describe, it, beforeAll, expect } from 'vitest'
import { execFileSync } from 'node:child_process'
import path from 'node:path'

/**
 * Seed idempotency: running seed twice must not duplicate work-experience.
 * Requires Postgres + env (same as other int tests).
 */
describe('seed idempotency', () => {
  let payload: Payload

  beforeAll(async () => {
    payload = await getPayload({ config })
  }, 120_000)

  it('work-experience count stays stable across two seed runs', async () => {
    const seed = () =>
      execFileSync('bun', ['run', 'seed'], {
        cwd: path.resolve(import.meta.dirname, '../..'),
        env: process.env,
        stdio: 'pipe',
      })

    seed()
    const afterFirst = await payload.count({
      collection: 'work-experience',
      overrideAccess: true,
    })

    seed()
    const afterSecond = await payload.count({
      collection: 'work-experience',
      overrideAccess: true,
    })

    expect(afterFirst.totalDocs).toBeGreaterThan(0)
    expect(afterSecond.totalDocs).toBe(afterFirst.totalDocs)
    expect(afterSecond.totalDocs).toBe(10)
  }, 180_000)
})
