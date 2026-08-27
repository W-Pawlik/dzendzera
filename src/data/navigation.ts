/**
 * Section anchors and the main navigation.
 *
 * Anchors end up in the URL as `#contact`, so they stay in English — a translated
 * fragment on a translated page reads as sloppy. Route slugs are the opposite case:
 * they are indexed, so they follow the main language (see `routes.ts` and ADR-0003).
 *
 * A section renders exactly the id listed here. Nothing anchors to a string literal.
 *
 * TODO(brief): replace with the sections from the wireframe, in page order.
 */
export const SECTION_IDS = {
  contact: 'contact',
} as const

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS]

/**
 * Main navigation, as route keys. Labels come from `dict.nav.items`, keyed by these.
 *
 * Four entries at most: the navbar must not compete with the hero, and a menu is not a
 * table of contents (ADR-0006).
 *
 * TODO(brief): align with `ROUTES` once the brief lists the pages.
 */
export const NAV_ITEM_KEYS = ['contact'] as const

export type NavItemKey = (typeof NAV_ITEM_KEYS)[number]
