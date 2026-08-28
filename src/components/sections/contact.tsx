import { ContactForm } from '@/components/form/contact-form'
import { Container } from '@/components/ui/container'
import { FocusPoint } from '@/components/ui/focus-point'
import { ImageFrame } from '@/components/ui/image-frame'
import { Section } from '@/components/ui/section'
import { SectionLabel } from '@/components/ui/section-label'
import { PORTFOLIO_IMAGES } from '@/data/portfolio'
import { SECTION_IDS } from '@/data/navigation'
import { getDictionary, getLocale } from '@/i18n/server'

export async function ContactSection() {
  const dict = await getDictionary()
  const locale = await getLocale()
  const copy = dict.home.enquiry

  return (
    <Section id={SECTION_IDS.contact} spacing="large" className="border-t border-line">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-grid">
          <div className="lg:col-span-5">
            <SectionLabel>{copy.label}</SectionLabel>
            <h2 className="mt-7 font-display text-display-section">
              <span className="block">{copy.headline[0]}</span>
              <span className="block">{copy.headline[1]}</span>
            </h2>
            <p className="mt-8 max-w-measure text-body-lg text-content-secondary">{copy.intro}</p>
            <div className="mt-12 max-w-sm">
              <ImageFrame
                image={PORTFOLIO_IMAGES.wildlife[5]!}
                alt={dict.home.images.wildlifeSpaceAlt}
                sizes="(min-width: 64rem) 32vw, 92vw"
                className="aspect-[4/3]"
              />
            </div>
            <p className="mt-4 flex items-center gap-3 font-mono text-meta text-content-tertiary uppercase">
              <FocusPoint />
              {copy.direct}
            </p>
            <p className="mt-2 max-w-measure text-body-sm text-content-tertiary">
              {copy.directUnavailable}
            </p>
          </div>
          <div className="lg:col-span-6 lg:col-start-7">
            <ContactForm locale={locale} copy={dict.contact} />
          </div>
        </div>
      </Container>
    </Section>
  )
}
