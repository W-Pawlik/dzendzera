import { Container } from '@/components/ui/container'
import {
  InteractiveBentoGallery,
  type BentoGalleryItem,
} from '@/components/ui/interactive-bento-gallery'
import { WildlifeOfferList } from '@/components/sections/wildlife-offer-list'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { PORTFOLIO_IMAGES } from '@/data/portfolio'
import { SECTION_IDS } from '@/data/navigation'
import type { Dictionary } from '@/i18n/dictionaries'

type WildlifeCopy = Dictionary['home']['wildlife']

export function WildlifeIntroSection({
  copy,
  gallery,
  images,
}: {
  copy: WildlifeCopy['intro']
  gallery: WildlifeCopy['gallery']
  images: Dictionary['home']['images']
}) {
  const galleryItems: BentoGalleryItem[] = PORTFOLIO_IMAGES.wildlife.map((image, index) => ({
    id: image.id,
    image,
    alt: images[image.altKey],
    label: gallery.captions[index] ?? '',
  }))

  return (
    <Section id={SECTION_IDS.wildlife} spacing="xl">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-grid">
          <div className="lg:col-span-7">
            <SectionHeader label={copy.label} headlineLines={copy.headline} />
          </div>
          <div className="lg:col-span-4 lg:col-start-9 lg:pt-24">
            <p className="font-display text-quote text-content">{copy.lead}</p>
            <p className="mt-8 max-w-measure text-body text-content-secondary">{copy.body}</p>
          </div>
        </div>
        <div className="mt-20">
          <InteractiveBentoGallery
            items={galleryItems}
            dialogLabel={copy.label}
            openLabel={gallery.openImage}
            closeLabel={gallery.closeImage}
          />
        </div>
      </Container>
    </Section>
  )
}

export function WildlifeOfferSection({
  copy,
  images,
}: {
  copy: WildlifeCopy['offer']
  images: Dictionary['home']['images']
}) {
  return (
    <Section id={SECTION_IDS.wildlifeOffer} spacing="large" className="bg-canvas-subtle">
      <Container>
        <SectionHeader label={copy.label} headlineLines={copy.headline} />
        <div className="mt-16">
          <WildlifeOfferList
            rows={copy.rows}
            images={PORTFOLIO_IMAGES.wildlife}
            imageAlts={PORTFOLIO_IMAGES.wildlife.map((image) => images[image.altKey])}
            contactHref={`#${SECTION_IDS.contact}`}
          />
        </div>
      </Container>
    </Section>
  )
}
