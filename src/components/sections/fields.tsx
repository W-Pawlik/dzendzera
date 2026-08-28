import { Container } from '@/components/ui/container'
import { Section } from '@/components/ui/section'
import { PORTFOLIO_IMAGES } from '@/data/portfolio'
import { SECTION_IDS } from '@/data/navigation'
import type { Dictionary } from '@/i18n/dictionaries'

import { FieldsMotion } from './fields-motion'

type FieldsCopy = Dictionary['home']['fields']

export function FieldsSection({
  copy,
  images,
}: {
  copy: FieldsCopy
  images: Dictionary['home']['images']
}) {
  const sport = PORTFOLIO_IMAGES.hero[0]!
  const wildlife = PORTFOLIO_IMAGES.hero[2]!

  return (
    <Section id={SECTION_IDS.fields} spacing="none" className="pt-[var(--hero-to-fields-gap)]">
      <Container>
        <FieldsMotion
          sectionLabel={copy.label}
          sectionLead={copy.lead}
          performance={{
            name: copy.performance.name,
            descriptor: copy.performance.descriptor,
            body: copy.performance.body,
            cta: copy.performance.cta,
            steps: copy.performance.steps,
            image: sport,
            target: SECTION_IDS.performance,
            alt: images.heroSportAlt,
          }}
          wildlife={{
            name: copy.wildlife.name,
            descriptor: copy.wildlife.descriptor,
            body: copy.wildlife.body,
            cta: copy.wildlife.cta,
            steps: copy.wildlife.steps,
            image: wildlife,
            target: SECTION_IDS.wildlife,
            alt: images.heroWildlifeAlt,
          }}
          performanceImage={sport}
          wildlifeImage={wildlife}
        />
      </Container>
    </Section>
  )
}
