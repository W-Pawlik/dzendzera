import { Container } from '@/components/ui/container'
import { FocusPoint } from '@/components/ui/focus-point'
import { WildlifeImageMotion } from '@/components/sections/wildlife-image-motion'
import { WildlifeOfferList } from '@/components/sections/wildlife-offer-list'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { PORTFOLIO_IMAGES } from '@/data/portfolio'
import { SECTION_IDS } from '@/data/navigation'
import type { Dictionary } from '@/i18n/dictionaries'

type WildlifeCopy = Dictionary['home']['wildlife']

const FIELD_NOTE_LAYOUT = [
  'col-span-2 md:col-span-7 md:col-start-1',
  'col-span-1 md:col-span-4 md:col-start-9 md:mt-section-tight',
  'col-span-2 md:col-span-5 md:col-start-4',
  'col-span-1 md:col-span-5 md:col-start-1',
  'col-span-1 md:col-span-4 md:col-start-8 md:mt-section-tight',
  'col-span-2 md:col-span-6 md:col-start-3',
  'col-span-2 md:col-span-4 md:col-start-1 md:mt-section-tight',
  'col-span-1 md:col-span-5 md:col-start-6',
  'col-span-1 md:col-span-4 md:col-start-10 md:mt-section-tight',
  'col-span-2 md:col-span-7 md:col-start-3',
] as const

export function WildlifeIntroSection({
  copy,
  images,
}: {
  copy: WildlifeCopy['intro']
  images: Dictionary['home']['images']
}) {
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
        <div className="mt-20 grid grid-cols-1 lg:grid-cols-12 lg:gap-grid">
          <WildlifeImageMotion
            image={PORTFOLIO_IMAGES.wildlife[0]!}
            alt={images.wildlifeEnvironmentAlt}
            sizes="(min-width: 64rem) 34vw, 92vw"
            className="aspect-[4/5] lg:col-span-4 lg:col-start-5"
            mode="parallax"
          />
        </div>
      </Container>
    </Section>
  )
}

export function WildlifeFieldNotesSection({
  copy,
  images,
}: {
  copy: WildlifeCopy['gallery']
  images: Dictionary['home']['images']
}) {
  const imageList = PORTFOLIO_IMAGES.wildlife
  const motionModes = [
    'parallax',
    'reveal',
    'static',
    'parallax',
    'static',
    'reveal',
    'static',
    'reveal',
    'static',
    'parallax',
  ] as const
  const aspectRatios = [
    'aspect-[3/2]',
    'aspect-[4/5]',
    'aspect-[3/2]',
    'aspect-[3/2]',
    'aspect-[16/9]',
    'aspect-[3/2]',
    'aspect-[4/5]',
    'aspect-[4/5]',
    'aspect-[3/2]',
    'aspect-[4/5]',
  ] as const
  return (
    <Section id={SECTION_IDS.wildlifeGallery} spacing="large">
      <Container>
        <div className="mb-10 flex items-center gap-3 font-mono text-section-label text-content-tertiary uppercase">
          <FocusPoint />
          {copy.label}
        </div>
        <div className="grid grid-cols-2 gap-x-grid gap-y-section-tight md:grid-cols-12 md:gap-y-section">
          {imageList.map((image, index) => (
            <figure key={image.id} className={FIELD_NOTE_LAYOUT[index] ?? FIELD_NOTE_LAYOUT[0]}>
              <WildlifeImageMotion
                image={image}
                alt={images[image.altKey]}
                sizes="(min-width: 64rem) 42vw, 48vw"
                className={aspectRatios[index] ?? 'aspect-[3/2]'}
                mode={motionModes[index] ?? 'static'}
              />
              <figcaption className="mt-3 flex items-center gap-3 font-mono text-meta text-content-tertiary uppercase">
                <FocusPoint className="size-1.5" />
                {copy.captions[index]}
              </figcaption>
            </figure>
          ))}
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
