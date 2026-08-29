import { Container } from '@/components/ui/container'
import { ButtonLink, CtaArrow } from '@/components/ui/button'
import { Logo } from '@/components/ui/logo'
import { SmoothScrollLink } from '@/components/ui/smooth-scroll-link'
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
          <SmoothScrollLink
            href={withLocale(ROUTES.home, locale)}
            aria-label={siteConfig.name}
            className="group flex items-center"
          >
            <Logo className="hidden sm:block" />
            {/* The supplied icon asset is still pending; keep the mobile wordmark visible. */}
            <span className="font-display text-body text-content sm:hidden">{siteConfig.name}</span>
          </SmoothScrollLink>

          <nav aria-label={dict.footer.navTitle} className="hidden items-center gap-6 lg:flex">
            {items.map((item) => (
              <SmoothScrollLink
                key={item.label}
                href={item.href}
                className="text-button text-content-secondary transition-colors duration-[var(--duration-fast)] hover:text-content"
              >
                {item.label}
              </SmoothScrollLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <LanguageSwitcher label={dict.common.languageSwitcher} />
            <ButtonLink
              href={`${withLocale(ROUTES.home, locale)}#contact`}
              variant="primary"
              size="md"
              className="hidden md:inline-flex"
            >
              {dict.nav.cta} <CtaArrow direction="up-right" />
            </ButtonLink>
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
