import { ButtonLink, CtaArrow } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { ImageFrame } from '@/components/ui/image-frame'
import { SECTION_IDS } from '@/data/navigation'
import { PORTFOLIO_IMAGES } from '@/data/portfolio'
import type { Dictionary } from '@/i18n/dictionaries'

type HeroCopy = Dictionary['home']['hero']
type ImageCopy = Dictionary['home']['images']

/**
 * The hero is intentionally static after entering the page. Its movement is limited to the
 * CSS reveal classes on the opening frame, type and supporting copy.
 */
export function HeroMotion({ copy, images }: { copy: HeroCopy; images: ImageCopy }) {
  const sport = PORTFOLIO_IMAGES.hero[0]!
  const motorsport = PORTFOLIO_IMAGES.hero[1]!
  const wildlife = PORTFOLIO_IMAGES.hero[2]!

  return (
    <div className="relative lg:min-h-[var(--hero-stage-height)]">
      <div className="relative overflow-hidden bg-canvas-deep lg:min-h-[calc(100svh-var(--navbar-height-scrolled))]">
        <Container className="relative z-10 flex flex-col gap-6 py-gutter lg:grid lg:min-h-[var(--hero-stage-height)] lg:grid-cols-12 lg:gap-grid lg:py-gutter">
          <div className="relative z-20 flex flex-col lg:col-span-6 lg:min-h-full">
            <h1 className="overflow-visible font-display text-display-hero text-content">
              <span className="mask-row block whitespace-nowrap">
                <span className="block hero-type-line">{copy.headline[0]}</span>
              </span>
              <span className="mask-row block whitespace-nowrap">
                <span className="block hero-type-line [animation-delay:90ms]">
                  {copy.headline[1]}
                </span>
              </span>
            </h1>
          </div>

          <div className="relative order-2 h-[min(130vw,32rem)] lg:hidden">
            <div className="absolute top-0 left-0 z-10 aspect-[4/5] w-[74%]">
              <ImageFrame
                image={sport}
                alt={images.heroSportAlt}
                priority
                sizes="74vw"
                className="size-full hero-frame-sport"
                imageClassName="hero-image-in"
              />
            </div>
            <div className="absolute top-[7%] right-[1%] z-20 aspect-[4/5] w-[37%]">
              <ImageFrame
                image={motorsport}
                alt={images.heroMotorsportAlt}
                sizes="37vw"
                className="size-full hero-frame-motorsport"
                imageClassName="hero-image-in"
              />
            </div>
            <div className="absolute right-[12%] bottom-[3%] z-20 aspect-[3/4] w-[40%]">
              <ImageFrame
                image={wildlife}
                alt={images.heroWildlifeAlt}
                sizes="40vw"
                className="size-full hero-frame-wildlife"
                imageClassName="hero-image-in"
              />
            </div>
          </div>

          <div className="pointer-events-none relative order-2 hidden h-[calc(var(--hero-mobile-dominant-height)+var(--spacing-section-tight))] lg:absolute lg:inset-0 lg:block lg:h-auto">
            <div className="absolute top-0 left-0 h-[var(--hero-mobile-dominant-height)] w-full lg:top-[var(--hero-dominant-top)] lg:right-[var(--hero-dominant-right)] lg:left-auto lg:h-[var(--hero-dominant-height)] lg:w-[var(--hero-dominant-width)]">
              <ImageFrame
                image={sport}
                alt={images.heroSportAlt}
                priority
                sizes="(min-width: 64rem) 50vw, 100vw"
                className="size-full hero-frame-sport"
                imageClassName="hero-image-in"
              />
            </div>
            <div className="absolute top-[var(--hero-third-top)] right-[var(--hero-third-right)] hidden h-[var(--hero-third-height)] w-[var(--hero-third-width)] lg:block">
              <ImageFrame
                image={motorsport}
                alt={images.heroMotorsportAlt}
                sizes="14vw"
                className="size-full hero-frame-motorsport"
                imageClassName="hero-image-in"
              />
            </div>
            <div className="absolute right-0 bottom-0 h-[var(--hero-secondary-height)] w-[var(--hero-secondary-width)] lg:right-[var(--hero-secondary-right)] lg:bottom-[var(--hero-secondary-bottom)]">
              <ImageFrame
                image={wildlife}
                alt={images.heroWildlifeAlt}
                sizes="22vw"
                className="size-full hero-frame-wildlife"
                imageClassName="hero-image-in"
              />
            </div>
          </div>

          <div className="relative z-20 order-3 flex max-w-measure hero-support-in flex-col gap-6 border-l border-line pl-4 lg:absolute lg:bottom-[var(--spacing-gutter)] lg:left-[var(--spacing-gutter)] lg:w-[calc(50%-var(--spacing-gutter))] lg:pl-5">
            <div className="flex flex-col gap-2">
              <p className="max-w-measure text-body-lg text-content-secondary">{copy.lead}</p>
            </div>
            <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
              <ButtonLink href={`#${SECTION_IDS.contact}`} variant="primary" size="lg">
                {copy.primaryCta} <CtaArrow direction="up-right" />
              </ButtonLink>
              <ButtonLink href={`#${SECTION_IDS.stories}`} variant="quiet">
                {copy.secondaryCta} <CtaArrow direction="down" />
              </ButtonLink>
            </div>
          </div>
        </Container>
      </div>
    </div>
  )
}
