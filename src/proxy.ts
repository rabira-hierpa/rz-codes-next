import { NextResponse, type NextRequest } from 'next/server'

import { SITE_URL } from '@/content/site'

/**
 * Password gate for non-public deployments. Off unless BASIC_AUTH_PASSWORD is set,
 * so production and local development are unaffected.
 */
export function proxy(request: NextRequest) {
  // One canonical host: www.<site> answers with a permanent redirect.
  const canonical = new URL(SITE_URL).host
  if (request.headers.get('host') === `www.${canonical}`) {
    const { pathname, search } = request.nextUrl
    return NextResponse.redirect(new URL(`${pathname}${search}`, SITE_URL), 301)
  }

  const password = process.env.BASIC_AUTH_PASSWORD

  if (password) {
    const user = process.env.BASIC_AUTH_USER || 'rz'
    const expected = `Basic ${Buffer.from(`${user}:${password}`).toString('base64')}`

    if (request.headers.get('authorization') !== expected) {
      return new NextResponse('Authentication required', {
        status: 401,
        headers: { 'WWW-Authenticate': 'Basic realm="Private", charset="UTF-8"' },
      })
    }
  }

  const response = NextResponse.next()
  if (request.headers.get('host')?.startsWith('dev.')) {
    response.headers.set('X-Robots-Tag', 'noindex, nofollow')
  }
  return response
}

// Build assets and images stay open: the image optimizer fetches them without credentials.
export const config = {
  matcher: ['/((?!_next/|.*\\.(?:png|jpe?g|webp|avif|gif|svg|ico)$).*)'],
}
