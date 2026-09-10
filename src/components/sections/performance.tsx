import { ButtonLink, CtaArrow } from '@/components/ui/button'
import { ScrollLitText } from '@/components/motion/scroll-lit-text'
import { OfferListPreview } from '@/components/sections/offer-list-preview'
import { AfterNoise } from '@/components/sections/after-noise'
import { PerformanceContactSheet } from '@/components/sections/performance-contact-sheet'
import { PerformanceStoryStack } from '@/components/sections/performance-story-stack'
import { Container } from '@/components/ui/container'
import { ImageFrame } from '@/components/ui/image-frame'
import {
  InteractiveBentoGallery,
  type BentoGalleryItem,
} from '@/components/ui/interactive-bento-gallery'
import { LineIcon, type LineIconName } from '@/components/ui/line-icon'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { SectionLabel } from '@/components/ui/section-label'
import { PORTFOLIO_IMAGES } from '@/data/portfolio'
import { SECTION_IDS } from '@/data/navigation'
import type { Dictionary } from '@/i18n/dictionaries'

type PerformanceCopy = Dictionary['home']['performance']

const PERFORMANCE_TAG_ICONS: readonly LineIconName[] = ['sport', 'motorsport']

export function PerformanceIntroSection({
  copy,
  images,
}: {
  copy: PerformanceCopy['intro']
  images: Dictionary['home']['images']
}) {
  return (
    <Section id={SECTION_IDS.performance} spacing="large" className="overflow-hidden">
      <Container>
        <div className="grid grid-cols-12 gap-grid">
          <div className="col-span-12 lg:col-span-7">
            <SectionLabel className="mb-7">{copy.label}</SectionLabel>
            <ScrollLitText as="h2" lines={copy.headline} size="section" />
          </div>
          <div className="col-span-12 self-end text-body text-content-secondary lg:col-span-4 lg:col-start-9">
            <p>{copy.lead}</p>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-grid">
          <p className="max-w-measure text-body text-content-secondary lg:col-span-4 lg:col-start-9">
            {copy.body}
          </p>
          <ul
            className="flex flex-wrap gap-x-6 gap-y-3 font-mono text-meta text-content-tertiary uppercase lg:col-span-4 lg:col-start-9"
            aria-label={copy.label}
          >
            {copy.tags.map((tag, index) => (
              <li key={tag} className="flex items-center gap-3">
                <LineIcon
                  name={PERFORMANCE_TAG_ICONS[index] ?? 'sport'}
                  className="size-5 text-accent"
                />
                {tag}
              </li>
            ))}
          </ul>
        </div>
      </Container>
      <div className="bleed mt-16 aspect-[2.2/1] max-h-[70svh] min-h-64">
        <ImageFrame
          image={PORTFOLIO_IMAGES.performance[0]!}
          alt={images.performanceWideAlt}
          sizes="100vw"
          className="size-full"
        />
      </div>
    </Section>
  )
}

export function PerformanceGallerySection({
  copy,
  images,
}: {
  copy: PerformanceCopy['gallery']
  images: Dictionary['home']['images']
}) {
  return (
    <Section id={SECTION_IDS.performanceGallery} spacing="default">
      <PerformanceContactSheet
        copy={copy}
        images={PORTFOLIO_IMAGES.performance}
        imageCopy={images}
      />
    </Section>
  )
}

export function PerformanceOfferSection({
  copy,
  images,
}: {
  copy: PerformanceCopy['offer']
  images: Dictionary['home']['images']
}) {
  return (
    <Section id={SECTION_IDS.offer} tone="invert" spacing="large">
      <Container>
        <SectionHeader
          label={copy.label}
          headlineLines={copy.headline}
          aside={<p>{copy.lead}</p>}
          tone="invert"
        />
        <div className="mt-16">
          <OfferListPreview
            rows={copy.rows}
            images={PORTFOLIO_IMAGES.performance}
            imageAlts={PORTFOLIO_IMAGES.performance.map((image) => images[image.altKey])}
            contactHref={`#${SECTION_IDS.contact}`}
            drawerLabel={copy.drawerLabel}
            drawerClose={copy.drawerClose}
          />
        </div>
        <p className="mt-5 font-mono text-meta text-content-invert-secondary">{copy.footnote}</p>
      </Container>
    </Section>
  )
}

export function PerformanceStorySection({
  copy,
  images,
}: {
  copy: PerformanceCopy['story']
  images: Dictionary['home']['images']
}) {
  const galleryItems: BentoGalleryItem[] = PORTFOLIO_IMAGES.performance
    .slice(0, 7)
    .map((image, index) => ({
      id: image.id,
      image,
      alt: images[image.altKey],
      label: copy.gallery.captions[index] ?? image.category.toUpperCase(),
    }))

  return (
    <Section id={SECTION_IDS.performanceStory} spacing="large">
      <Container>
        <div className="max-w-measure">
          <h2 className="font-display text-display-project">{copy.title}</h2>
        </div>
      </Container>
      <div className="mt-16 lg:mt-24">
        <div className="hidden lg:block">
          <PerformanceStoryStack
            images={PORTFOLIO_IMAGES.performance}
            alts={PORTFOLIO_IMAGES.performance.map((image) => images[image.altKey])}
          />
        </div>
        <div className="lg:hidden">
          <Container>
            <InteractiveBentoGallery
              items={galleryItems}
              dialogLabel={copy.title}
              openLabel={copy.gallery.openImage}
              closeLabel={copy.gallery.closeImage}
            />
          </Container>
        </div>
      </div>
      <Container>
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-line pt-8 lg:mt-24 lg:grid-cols-12 lg:gap-grid">
          <p className="max-w-measure font-display text-quote text-content lg:col-span-6">
            {copy.lead}
          </p>
          <ButtonLink
            href={`#${SECTION_IDS.stories}`}
            variant="secondary"
            className="self-start lg:col-span-3 lg:col-start-10"
          >
            {copy.cta}
            <CtaArrow />
          </ButtonLink>
        </div>
      </Container>
    </Section>
  )
}

export function PerformanceTransitionSection({
  copy,
  images,
}: {
  copy: Dictionary['home']['transition']
  images: Dictionary['home']['images']
}) {
  return (
    <Section spacing="none" className="border-y border-line bg-canvas-deep">
      <AfterNoise
        copy={copy}
        layers={PORTFOLIO_IMAGES.transition}
        alt={images.wildlifeParallaxAlt}
      />
    </Section>
  )
}
