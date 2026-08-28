import {
  AboutSection,
  PricingSection,
  ProcessSection,
  StoriesSection,
} from '@/components/sections/editorial'
import { ContactSection } from '@/components/sections/contact'
import { FieldsSection } from '@/components/sections/fields'
import { HeroSection } from '@/components/sections/hero'
import {
  PerformanceGallerySection,
  PerformanceIntroSection,
  PerformanceOfferSection,
  PerformanceStorySection,
  PerformanceTransitionSection,
} from '@/components/sections/performance'
import {
  WildlifeFieldNotesSection,
  WildlifeIntroSection,
  WildlifeOfferSection,
} from '@/components/sections/wildlife'
import { getDictionary } from '@/i18n/server'

/** The homepage follows the documented funnel: impact → orientation → immersion → offer → fit → contact. */
export default async function HomePage() {
  const dict = await getDictionary()

  return (
    <>
      <HeroSection copy={dict.home.hero} images={dict.home.images} />
      <FieldsSection copy={dict.home.fields} images={dict.home.images} />
      <PerformanceIntroSection copy={dict.home.performance.intro} images={dict.home.images} />
      <PerformanceGallerySection copy={dict.home.performance.gallery} images={dict.home.images} />
      <PerformanceOfferSection copy={dict.home.performance.offer} images={dict.home.images} />
      <PerformanceStorySection copy={dict.home.performance.story} images={dict.home.images} />
      <PerformanceTransitionSection copy={dict.home.transition} images={dict.home.images} />
      <WildlifeIntroSection copy={dict.home.wildlife.intro} images={dict.home.images} />
      <WildlifeFieldNotesSection copy={dict.home.wildlife.gallery} images={dict.home.images} />
      <WildlifeOfferSection copy={dict.home.wildlife.offer} images={dict.home.images} />
      <AboutSection copy={dict.home.about} images={dict.home.images} />
      <StoriesSection copy={dict.home.stories} images={dict.home.images} />
      <PricingSection copy={dict.home.pricing} />
      <ProcessSection copy={dict.home.process} />
      <ContactSection />
    </>
  )
}
