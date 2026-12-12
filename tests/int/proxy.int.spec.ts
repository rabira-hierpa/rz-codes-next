// @vitest-environment node
import { NextRequest } from 'next/server'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { SITE_URL } from '@/content/site'
import { proxy } from '@/proxy'

const request = (host: string, authorization?: string) =>
  new NextRequest(`https://${host}/about`, {
    headers: { host, ...(authorization ? { authorization } : {}) },
  })

const basic = (user: string, password: string) => `Basic ${btoa(`${user}:${password}`)}`

afterEach(() => vi.unstubAllEnvs())

describe('proxy', () => {
  it('leaves the site open when no password is configured', () => {
    vi.stubEnv('BASIC_AUTH_PASSWORD', '')
    const response = proxy(request('rzcodes.com'))
    expect(response.status).toBe(200)
    expect(response.headers.get('x-robots-tag')).toBeNull()
  })

  it('keeps dev hosts out of search engines', () => {
    vi.stubEnv('BASIC_AUTH_PASSWORD', '')
    expect(proxy(request('dev.rzcodes.com')).headers.get('x-robots-tag')).toBe('noindex, nofollow')
  })

  it('asks for a password when one is configured', () => {
    vi.stubEnv('BASIC_AUTH_PASSWORD', 'example-only')
    const response = proxy(request('dev.rzcodes.com'))
    expect(response.status).toBe(401)
    expect(response.headers.get('www-authenticate')).toContain('Basic')
  })

  it('rejects a wrong password', () => {
    vi.stubEnv('BASIC_AUTH_PASSWORD', 'example-only')
    expect(proxy(request('dev.rzcodes.com', basic('rz', 'nope'))).status).toBe(401)
    expect(proxy(request('dev.rzcodes.com', 'Basic %%%')).status).toBe(401)
  })

  it('lets the right credentials through, with a configurable user name', () => {
    vi.stubEnv('BASIC_AUTH_PASSWORD', 'example-only')
    expect(proxy(request('dev.rzcodes.com', basic('rz', 'example-only'))).status).toBe(200)

    vi.stubEnv('BASIC_AUTH_USER', 'someone')
    expect(proxy(request('dev.rzcodes.com', basic('rz', 'example-only'))).status).toBe(401)
    expect(proxy(request('dev.rzcodes.com', basic('someone', 'example-only'))).status).toBe(200)
  })

  it('sends www to the canonical host, keeping path and query', () => {
    vi.stubEnv('BASIC_AUTH_PASSWORD', '')
    const { host } = new URL(SITE_URL)
    const response = proxy(
      new NextRequest(`https://www.${host}/apps?app=nota`, { headers: { host: `www.${host}` } }),
    )
    expect(response.status).toBe(301)
    expect(response.headers.get('location')).toBe(`${SITE_URL}/apps?app=nota`)
  })
})
