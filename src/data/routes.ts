/**
 * Every route of the site, in one place.
 *
 * This is the source of truth for the sitemap — and the only mechanism that keeps a new
 * page from being invisible to search engines. A route that is not listed here still
 * works when typed by hand, and nothing else will ever tell you it is missing.
 * See ADR-0006 and .agents/checklists/new-route.md.
 *
 * Paths are written **without** the locale prefix; `withLocale()` adds it. Slugs follow
 * the main language (they are indexed). These routes currently have no translated
 * path segment beyond the locale prefix.
 *
 * The MVP is a single homepage; detail routes can be added once stories and business facts
 * are confirmed.
 */

type Route = {
  /** Path without the locale prefix, always leading-slash. */
  path: string
  /**
   * Relative priority for the sitemap. The home page is the entry point; detail pages
   * sit below it. Left undefined means "let the crawler decide", which is fine.
   */
  priority?: number
}

export const ROUTES = {
  home: '/',
  /** Internal design-system reference. Deliberately absent from `INDEXABLE_ROUTES`. */
  system: '/system',
} as const

export type RouteKey = keyof typeof ROUTES

/**
 * Routes that belong in the sitemap and in hreflang sets.
 *
 * `/system` never appears here: it is excluded from the index by metadata, not by
 * robots.txt — those two mechanisms are mutually exclusive (.agents/08).
 */
export const INDEXABLE_ROUTES: readonly Route[] = [{ path: ROUTES.home, priority: 1 }]
