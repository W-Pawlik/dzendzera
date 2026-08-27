import { ContactSection } from '@/components/sections/contact'
import { ButtonLink, CtaArrow } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { Headline } from '@/components/ui/headline'
import { Section } from '@/components/ui/section'
import { SectionLabel } from '@/components/ui/section-label'
import { ROUTES } from '@/data/routes'
import { withLocale } from '@/i18n/config'
import { getDictionary, getLocale } from '@/i18n/server'

/**
 * The home page is a **flat list of sections** and nothing else: no layout glue, no
 * wrappers, no conditionals. Sections own their spacing and tone, so this file stays
 * readable as a table of contents (.agents/03-architecture.md).
 *
 * TODO(brief): replace the placeholder block below with the sections from the wireframe,
 * in the order the funnel dictates. The hero entrance is a CSS class (`hero-in`), so the
 * first screen paints with the document instead of waiting for hydration (ADR-0009).
 */
export default async function HomePage() {
  const dict = await getDictionary()
  const locale = await getLocale()

  return (
    <>
      <Section spacing="xl">
        <Container>
          <SectionLabel className="mb-7 hero-in">{dict.home.label}</SectionLabel>
          <Headline
            as="h1"
            lines={dict.home.headline}
            className="hero-in text-display-hero"
            lineClassName="mask-row"
          />
          <p className="mt-8 max-w-measure hero-in text-body-lg text-content-secondary">
            {dict.home.body}
          </p>
          <ButtonLink
            href={withLocale(ROUTES.system, locale)}
            size="lg"
            variant="secondary"
            className="mt-10 hero-in"
          >
            {dict.home.cta}
            <CtaArrow />
          </ButtonLink>
        </Container>
      </Section>

      <ContactSection />
    </>
  )
}
