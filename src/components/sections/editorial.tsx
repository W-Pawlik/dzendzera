import { ButtonLink, CtaArrow } from '@/components/ui/button'
import { Container } from '@/components/ui/container'
import { ImageFrame } from '@/components/ui/image-frame'
import { ProcessTimeline } from '@/components/sections/process-timeline'
import { SelectedStories } from '@/components/sections/selected-stories'
import { Section } from '@/components/ui/section'
import { SectionHeader } from '@/components/ui/section-header'
import { PORTFOLIO_IMAGES, STORY_IMAGES } from '@/data/portfolio'
import { SECTION_IDS } from '@/data/navigation'
import type { Dictionary } from '@/i18n/dictionaries'

export function AboutSection({
  copy,
  images,
}: {
  copy: Dictionary['home']['about']
  images: Dictionary['home']['images']
}) {
  return (
    <Section id={SECTION_IDS.about} spacing="large">
      <Container>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-grid">
          <ImageFrame
            image={PORTFOLIO_IMAGES.about}
            alt={images.aboutAlt}
            sizes="(min-width: 64rem) 34vw, 92vw"
            className="aspect-[4/5] lg:col-span-4 lg:col-start-2"
          />
          <div className="lg:col-span-6 lg:col-start-7">
            <SectionHeader label={copy.label} headlineLines={copy.headline} />
            <p className="mt-10 max-w-measure text-body-lg text-content">{copy.body}</p>
            <p className="mt-6 max-w-measure text-body text-content-secondary">{copy.secondary}</p>
            <ButtonLink href={`#${SECTION_IDS.contact}`} variant="secondary" className="mt-8">
              {copy.cta}
              <CtaArrow />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </Section>
  )
}

export function StoriesSection({
  copy,
  images,
}: {
  copy: Dictionary['home']['stories']
  images: Dictionary['home']['images']
}) {
  return (
    <Section id={SECTION_IDS.stories} spacing="large" className="bg-canvas-subtle">
      <Container>
        <SectionHeader label={copy.label} headlineLines={copy.headline} />
        <div className="mt-16">
          <SelectedStories
            items={copy.items}
            images={[STORY_IMAGES[0]!, STORY_IMAGES[1]!, STORY_IMAGES[2]!, STORY_IMAGES[3]!]}
            imageAlts={[
              images.performanceWideAlt,
              images.performanceDetailAlt,
              images.motorsportWideAlt,
              images.wildlifeEnvironmentAlt,
            ]}
            storyHref={`#${SECTION_IDS.performanceStory}`}
          />
        </div>
      </Container>
    </Section>
  )
}

export function PricingSection({ copy }: { copy: Dictionary['home']['pricing'] }) {
  return (
    <Section id={SECTION_IDS.pricing} spacing="large">
      <Container>
        <SectionHeader
          label={copy.label}
          headlineLines={copy.headline}
          aside={<p>{copy.lead}</p>}
        />
        <div className="mt-16 border-t border-line">
          {copy.rows.map((row) => (
            <details key={row.title} className="group border-b border-line py-5">
              <summary className="grid min-w-0 cursor-pointer list-none grid-cols-1 items-start gap-2 marker:hidden md:grid-cols-12 md:items-center md:gap-grid">
                <span className="min-w-0 font-display text-display-card md:col-span-8 md:col-start-1">
                  {row.title}
                </span>
                <span className="max-w-full text-left font-mono text-meta break-words text-content-secondary md:text-right">
                  {row.value}
                </span>
              </summary>
              <p className="mt-5 max-w-measure pl-8 text-body-sm text-content-secondary md:pl-0 md:pl-[calc(8.333%+var(--spacing-grid))]">
                {copy.lead}
              </p>
            </details>
          ))}
        </div>
        <p className="mt-5 font-mono text-meta text-content-tertiary">{copy.footnote}</p>
        <ButtonLink href={`#${SECTION_IDS.contact}`} variant="secondary" className="mt-8">
          {copy.label}
          <CtaArrow />
        </ButtonLink>
      </Container>
    </Section>
  )
}

export function ProcessSection({ copy }: { copy: Dictionary['home']['process'] }) {
  return (
    <Section id={SECTION_IDS.process} tone="invert" spacing="large">
      <Container>
        <SectionHeader label={copy.label} headlineLines={copy.headline} tone="invert" />
        <ProcessTimeline steps={copy.steps} />
      </Container>
    </Section>
  )
}
