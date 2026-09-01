import { NextResponse, type NextRequest } from 'next/server'

import { defaultLocale, locales } from '@/i18n/config'

/**
 * Polish is the primary market. The language switcher provides an explicit path to the
 * English version, so an unprefixed URL always resolves to Polish instead of guessing
 * from browser preferences.
 */
export function pickLocale(_header: string | null) {
  return defaultLocale
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl

  const hasLocale = locales.some(
    (locale) => pathname === `/${locale}` || pathname.startsWith(`/${locale}/`),
  )
  if (hasLocale) return

  const url = request.nextUrl.clone()
  url.pathname = pathname === '/' ? `/${defaultLocale}` : `/${defaultLocale}${pathname}`

  return NextResponse.redirect(url)
}

export const config = {
  // Skip Next internals and anything with a file extension (images, robots.txt,
  // sitemap.xml, the manifest) — those must not be locale-prefixed.
  matcher: ['/((?!_next|.*\\.).*)'],
}
