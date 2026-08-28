import Link from 'next/link'

import { Container } from '@/components/ui/container'
import { NAV_ITEM_KEYS } from '@/data/navigation'
import { ROUTES } from '@/data/routes'
import { siteConfig } from '@/data/site'
import { withLocale } from '@/i18n/config'
import { getDictionary, getLocale } from '@/i18n/server'

import { LanguageSwitcher } from './language-switcher'
import { MobileMenu } from './mobile-menu'
import { NavbarMotion } from './navbar-motion'

/**
 * Sticky navigation. A Server Component: the bar, the links and the CTA are static, and
 * only the mobile menu needs state — see .agents/03-architecture.md.
 *
 * The entrance animation is a CSS class (`navbar-in`), so the bar does not wait for
 * hydration to appear (ADR-0009).
 *
 */
export async function Navbar() {
  const dict = await getDictionary()
  const locale = await getLocale()

  const items = NAV_ITEM_KEYS.map((key) => ({
    href: `${withLocale(ROUTES.home, locale)}#${key}`,
    label: dict.nav.items[key],
  }))

  return (
    <NavbarMotion>
      <Container>
        <div className="flex h-[var(--navbar-height-scrolled)] items-center justify-between gap-6">
          <Link
            href={withLocale(ROUTES.home, locale)}
            className="font-display text-body-lg tracking-tight"
          >
            {/* TODO(brand): replace with the wordmark once the logo is delivered. */}
            {siteConfig.name || 'TODO(brief)'}
          </Link>

          <nav aria-label={dict.footer.navTitle} className="hidden items-center gap-6 lg:flex">
            {items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="text-button text-content-secondary transition-colors duration-[var(--duration-fast)] hover:text-content"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher label={dict.common.languageSwitcher} />
            <Link
              href={`${withLocale(ROUTES.home, locale)}#contact`}
              className="hidden text-button text-content hover:text-accent md:inline-flex"
            >
              {dict.nav.cta}
            </Link>
            <MobileMenu
              openLabel={dict.nav.openMenu}
              closeLabel={dict.nav.closeMenu}
              items={items}
              cta={{ href: `${withLocale(ROUTES.home, locale)}#contact`, label: dict.nav.cta }}
            />
          </div>
        </div>
      </Container>
    </NavbarMotion>
  )
}
