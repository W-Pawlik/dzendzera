/**
 * Single source of truth for facts about the business: name, contact details, opening
 * hours, social links. Referenced by the footer, the contact section, the error page and
 * the metadata, so a change here propagates everywhere.
 *
 * +--------------------------------------------------------------------------+
 * | TODO(brief): EVERY VALUE HERE IS EMPTY ON PURPOSE.                       |
 * |                                                                          |
 * | Fill it from .agents/intake/03-business-facts.md. Do NOT invent an        |
 * | address, a phone number, opening hours or a rating: on the site of a real |
 * | business an invented fact is misinformation, not a placeholder.           |
 * |                                                                          |
 * | Components check `hasPublishableContactDetails` before rendering a        |
 * | contact block, so an empty value renders nothing rather than a blank line.|
 * +--------------------------------------------------------------------------+
 *
 * NAP (name, address, phone) has to match the public business profile character for
 * character — `ul.` vs `ulica` weakens the match.
 */

import { resolveSiteUrl } from '@/lib/seo/site-url'

/**
 * Written out rather than inferred with `as const`, so the fields that can legitimately
 * be empty stay typed as `string`. With literal types, `phone !== ''` narrows to "always
 * true" and TypeScript reports the gates below as dead code — which they are not.
 */
type SiteConfig = {
  name: string
  legalName: string
  /** Formal name — company details, footer, anything that has to match public records. */
  fullLegalName: string
  tagline: string
  description: string
  /** 0 while unknown. Feeds "in business since" copy and the planned JSON-LD. */
  foundedYear: number
  /** Static, not derived from the clock — a build in January must not roll it back. */
  copyrightYear: number
  address: { street: string; postalCode: string; city: string; country: string }
  contact: { phone: string; phoneHref: string; email: string }
  openingHours: ReadonlyArray<{ days: string; hours: string }>
  social: ReadonlyArray<{ label: string; href: string }>
}

export const siteConfig: SiteConfig = {
  name: 'DŻENDŻERA',
  legalName: 'Maciej Dżendżera',
  fullLegalName: 'Maciej Dżendżera',
  tagline: 'INSTINCT IN MOTION.',
  description: 'Fotografia sportu, motorsportu i dzikiej natury.',
  foundedYear: 0,
  copyrightYear: 2026,

  address: { street: '', postalCode: '', city: '', country: 'PL' },

  contact: { phone: '', phoneHref: '', email: '' },

  openingHours: [],

  social: [],
}

/**
 * True once the contact block has something to render. Components use this instead of
 * checking individual fields, so an unfinished `site.ts` never ships an empty line where
 * a phone number should be.
 */
export const hasPublishableContactDetails =
  siteConfig.contact.phone !== '' && siteConfig.address.street !== ''

/**
 * Absolute origin of the deployment. Needed for metadataBase, Open Graph and the
 * sitemap. Localhost is a development convenience only — a production build without
 * `NEXT_PUBLIC_SITE_URL` fails instead of shipping a canonical nobody can resolve.
 * See `@/lib/seo/site-url`.
 */
export const siteUrl = resolveSiteUrl(
  process.env.NEXT_PUBLIC_SITE_URL,
  process.env.NODE_ENV === 'production',
)
