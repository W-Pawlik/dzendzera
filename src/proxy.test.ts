import type { NextRequest } from 'next/server'
import { describe, expect, it } from 'vitest'

import { defaultLocale } from '@/i18n/config'

import { pickLocale, proxy } from './proxy'

describe('pickLocale', () => {
  it('always uses the primary market language', () => {
    expect(pickLocale(null)).toBe(defaultLocale)
    expect(pickLocale('en-GB,en;q=0.9')).toBe(defaultLocale)
    expect(pickLocale('de,fr')).toBe(defaultLocale)
  })
})

/* Minimal stand-in: the proxy only touches nextUrl. */
function requestFor(pathname: string, acceptLanguage?: string): NextRequest {
  const url = new URL('https://example.com' + pathname)

  return {
    nextUrl: { pathname, clone: () => new URL(url) },
    headers: new Headers(acceptLanguage ? { 'accept-language': acceptLanguage } : {}),
  } as unknown as NextRequest
}

describe('proxy', () => {
  it('leaves an already-prefixed path alone', () => {
    expect(proxy(requestFor('/pl/kontakt'))).toBeUndefined()
  })

  it('redirects the root to the primary locale', () => {
    const response = proxy(requestFor('/', 'en'))

    expect(response?.headers.get('location')).toBe('https://example.com/pl')
  })

  it('keeps the rest of the path when prefixing', () => {
    const response = proxy(requestFor('/kontakt', 'en'))

    expect(response?.headers.get('location')).toBe('https://example.com/pl/kontakt')
  })

  it('does not treat a path that merely starts with the locale letters as prefixed', () => {
    const response = proxy(requestFor('/planowanie', 'pl'))

    expect(response?.headers.get('location')).toBe('https://example.com/pl/planowanie')
  })
})
