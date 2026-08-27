import type { Metadata, Viewport } from 'next'
import { notFound } from 'next/navigation'

import { Footer } from '@/components/layout/footer'
import { Navbar } from '@/components/layout/navbar'
import { isLocale, locales, localeMeta } from '@/i18n/config'
import { getDictionary } from '@/i18n/server'
import { buildMetadata } from '@/lib/seo/metadata'

import '@/styles/globals.css'

/**
 * TODO(brand): load the brand typefaces here.
 *
 *   import { Inter } from 'next/font/google'
 *
 *   const display = Inter({
 *     variable: '--font-display-family',
 *     // `latin-ext` is not optional: Polish diacritics live there.
 *     subsets: ['latin', 'latin-ext'],
 *     display: 'swap',
 *   })
 *
 * then add `display.variable` to the class list on <html>. The variable names are the
 * contract — `src/styles/base.css` maps `--font-*-family` onto `--font-brand-*`, and the
 * theme reads only those. next/font self-hosts the files, so there is no render-blocking
 * third-party request and no layout shift from a late swap.
 *
 * Until then the fallback stack renders, which is on purpose: a placeholder typeface is
 * honest, a wrong one looks like a decision.
 */

/** Every locale is prerendered as static HTML at build time. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return buildMetadata({ locale })
}

/** TODO(brand): must match `--color-canvas` in theme.css and the manifest colours. */
export const viewport: Viewport = {
  themeColor: '#f4f4f3',
}

/**
 * Root layout. It lives under `[locale]` so `locale` becomes a root parameter, which lets
 * every Server Component read its copy via `getDictionary()` instead of having the locale
 * drilled through props.
 *
 * `Navbar` and `Footer` live here, around `<main>`: they are the same on every route.
 */
export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  const dict = await getDictionary()

  return (
    // TODO(brand): add the next/font variables to this class list, e.g.
    // className={cn('antialiased', display.variable, mono.variable)}
    <html lang={localeMeta[locale].htmlLang} className="antialiased">
      <body>
        <a
          href="#content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-control focus:bg-accent focus:px-4 focus:py-2 focus:text-body-sm focus:text-accent-contrast"
        >
          {dict.common.skipToContent}
        </a>
        <Navbar />
        <main id="content">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
