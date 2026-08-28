import { Container } from '@/components/ui/container'
import { Logo } from '@/components/ui/logo'
import { SmoothScrollLink } from '@/components/ui/smooth-scroll-link'
import { NAV_ITEM_KEYS } from '@/data/navigation'
import { ROUTES } from '@/data/routes'
import { hasPublishableContactDetails, siteConfig } from '@/data/site'
import { withLocale } from '@/i18n/config'
import { getDictionary, getLocale } from '@/i18n/server'

/**
 * Site footer: navigation, contact details, legal line.
 *
 * Contact details are gated on `hasPublishableContactDetails` so an unfinished
 * `src/data/site.ts` renders nothing instead of an empty line where a phone number
 * belongs — and so nobody is tempted to type a plausible-looking number in to fill it
 * (.agents/09-content-and-copy.md).
 */
export async function Footer() {
  const dict = await getDictionary()
  const locale = await getLocale()

  return (
    <footer className="border-t border-line bg-canvas-deep py-section-tight">
      <Container>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          <div>
            <SmoothScrollLink
              href={withLocale(ROUTES.home, locale)}
              aria-label={siteConfig.name}
              className="group inline-flex"
            >
              <Logo />
            </SmoothScrollLink>
            <p className="mt-3 max-w-measure text-body-sm text-content-secondary">
              {siteConfig.tagline}
            </p>
          </div>

          <nav aria-label={dict.footer.navTitle}>
            <p className="font-mono text-label text-content-tertiary uppercase">
              {dict.footer.navTitle}
            </p>
            <ul className="mt-4 flex flex-col gap-2">
              {NAV_ITEM_KEYS.map((key) => (
                <li key={key}>
                  <SmoothScrollLink
                    href={`${withLocale(ROUTES.home, locale)}#${key}`}
                    className="text-body text-content-secondary transition-colors duration-[var(--duration-fast)] hover:text-content"
                  >
                    {dict.nav.items[key]}
                  </SmoothScrollLink>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-mono text-label text-content-tertiary uppercase">
              {dict.footer.contactTitle}
            </p>
            {hasPublishableContactDetails ? (
              <address className="mt-4 flex flex-col gap-2 text-body text-content-secondary not-italic">
                <a
                  href={siteConfig.contact.phoneHref}
                  className="transition-colors duration-[var(--duration-fast)] hover:text-content"
                >
                  {siteConfig.contact.phone}
                </a>
                <span>
                  {siteConfig.address.street}, {siteConfig.address.postalCode}{' '}
                  {siteConfig.address.city}
                </span>
              </address>
            ) : (
              /* Visible on purpose: an unfinished footer has to be obvious to the person
                 building the site, not quietly empty. */
              <p className="mt-4 text-body-sm text-content-ghost">TODO(brief): dane kontaktowe</p>
            )}
          </div>
        </div>

        <p className="mt-12 font-mono text-meta text-content-tertiary uppercase">
          &copy; {siteConfig.copyrightYear} {siteConfig.fullLegalName}. {dict.footer.rights}
        </p>
      </Container>
    </footer>
  )
}
