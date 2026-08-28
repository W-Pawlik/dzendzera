import type { Metadata, Viewport } from 'next'
import { Anybody, IBM_Plex_Mono, IBM_Plex_Sans } from 'next/font/google'
import { notFound } from 'next/navigation'

import { Footer } from '@/components/layout/footer'
import { Navbar } from '@/components/layout/navbar'
import { isLocale, locales, localeMeta } from '@/i18n/config'
import { getDictionary } from '@/i18n/server'
import { buildMetadata } from '@/lib/seo/metadata'

import '@/styles/globals.css'

const displayFont = Anybody({
  variable: '--font-display-family',
  subsets: ['latin-ext'],
  axes: ['wdth'],
  display: 'swap',
})

const sansFont = IBM_Plex_Sans({
  variable: '--font-sans-family',
  subsets: ['latin-ext'],
  display: 'swap',
})

const monoFont = IBM_Plex_Mono({
  variable: '--font-mono-family',
  weight: ['400', '500'],
  subsets: ['latin-ext'],
  display: 'swap',
})

/** Every locale is prerendered as static HTML at build time. */
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()

  return buildMetadata({ locale })
}

export const viewport: Viewport = {
  themeColor: '#090a09',
  colorScheme: 'dark',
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
    <html
      lang={localeMeta[locale].htmlLang}
      className={`${displayFont.variable} ${sansFont.variable} ${monoFont.variable} antialiased`}
    >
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
