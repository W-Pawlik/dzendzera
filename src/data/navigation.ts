/**
 * Section anchors and the main navigation.
 *
 * Anchors end up in the URL as `#contact`, so they stay in English — a translated
 * fragment on a translated page reads as sloppy. Route slugs are the opposite case:
 * they are indexed, so they follow the main language (see `routes.ts` and ADR-0003).
 *
 * A section renders exactly the id listed here. Nothing anchors to a string literal.
 *
 * Homepage anchors follow the approved homepage wireframe in `.agents/specs/page-home.md`.
 */
export const SECTION_IDS = {
  hero: 'hero',
  fields: 'fields',
  performance: 'performance',
  performanceGallery: 'performance-gallery',
  performanceStory: 'performance-story',
  wildlife: 'wildlife',
  wildlifeGallery: 'wildlife-gallery',
  wildlifeOffer: 'wildlife-offer',
  about: 'about',
  stories: 'stories',
  pricing: 'pricing',
  process: 'process',
  contact: 'contact',
  offer: 'offer',
} as const

export type SectionId = (typeof SECTION_IDS)[keyof typeof SECTION_IDS]

/**
 * Main navigation, as route keys. Labels come from `dict.nav.items`, keyed by these.
 *
 * Four entries at most: the navbar must not compete with the hero, and a menu is not a
 * table of contents (ADR-0006).
 *
 * Four quiet entries keep the navbar from competing with the photography; deeper sections
 * remain reachable through in-page CTAs and the mobile drawer.
 */
export const NAV_ITEM_KEYS = ['performance', 'wildlife', 'stories', 'about'] as const

export type NavItemKey = (typeof NAV_ITEM_KEYS)[number]
