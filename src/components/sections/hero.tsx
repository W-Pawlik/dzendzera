import { Section } from '@/components/ui/section'
import { HeroMotion } from '@/components/sections/hero-motion'
import { SECTION_IDS } from '@/data/navigation'
import type { Dictionary } from '@/i18n/dictionaries'

type HeroCopy = Dictionary['home']['hero']
type ImageCopy = Dictionary['home']['images']

export function HeroSection({ copy, images }: { copy: HeroCopy; images: ImageCopy }) {
  return (
    <Section id={SECTION_IDS.hero} spacing="none" className="relative overflow-hidden">
      <HeroMotion copy={copy} images={images} />
    </Section>
  )
}
