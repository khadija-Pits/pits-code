import createMiddleware from 'next-intl/middleware'
import { type NextRequest, NextResponse } from 'next/server'

import { serviceSlugs } from './content/en/services'
import { routing } from './i18n/routing'

const intl = createMiddleware(routing)

/** /services/<slug>/ (optionally with a locale prefix) */
const SERVICE_PATH = /^\/(?:[a-z]{2}\/)?services\/([^/]+)\/?$/

/**
 * next-intl routing, plus a real 404 for service slugs we don't have.
 * Under Cache Components a page's notFound() streams after a 200 has been sent,
 * so unknown slugs are rewritten here to a path no route matches; Next then
 * answers 404 with app/global-not-found.tsx.
 */
export default function proxy(req: NextRequest) {
  const match = SERVICE_PATH.exec(req.nextUrl.pathname)
  if (match && !serviceSlugs.includes(match[1]!)) {
    return NextResponse.rewrite(new URL('/en/_not-found/missing/', req.url))
  }
  return intl(req)
}

export const config = {
  // Skip Payload (admin + API), Next internals and static files.
  matcher: ['/((?!api|admin|_next|_vercel|.*\\..*).*)'],
}
