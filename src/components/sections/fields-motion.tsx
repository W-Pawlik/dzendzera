'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { RevealGroup, RevealItem } from '@/components/motion/reveal'
import { FieldPanel, type FieldPanelProps } from '@/components/sections/field-panel'
import { FocusPoint } from '@/components/ui/focus-point'
import { ImageFrame } from '@/components/ui/image-frame'
import { SectionLabel } from '@/components/ui/section-label'
import type { PortfolioImage } from '@/data/portfolio'
import { FIELDS_SEQUENCE, DURATION, EASE } from '@/lib/motion/tokens'
import { loadGsap } from '@/lib/motion/gsap'
import { useIsDesktop } from '@/hooks/use-media-query'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

type FieldsMotionProps = {
  sectionLabel: string
  sectionLead: string
  performance: FieldPanelProps
  wildlife: FieldPanelProps
  performanceImage: PortfolioImage
  wildlifeImage: PortfolioImage
}

function FieldCopy({ field, showSteps }: { field: FieldPanelProps; showSteps: boolean }) {
  return (
    <div className="max-w-measure text-content">
      <p className="flex items-center gap-3 font-mono text-meta text-content-secondary uppercase">
        <FocusPoint />
        {field.descriptor}
      </p>
      <h2 className="mt-4 font-display text-display-project">{field.name}</h2>
      <p className="mt-4 max-w-measure text-body text-content-secondary">{field.body}</p>
      <AnimatePresence initial={false}>
        {showSteps && (
          <motion.ul
            initial={{ opacity: 0, y: '10px' }}
            animate={{ opacity: 1, y: '0px' }}
            exit={{ opacity: 0, y: '-10px' }}
            transition={{ duration: DURATION.base, ease: EASE.outQuint }}
            className="mt-8 space-y-3 border-l border-accent/60 pl-4 font-mono text-meta text-content uppercase"
          >
            {field.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  )
}

/** Native scroll progress reveals six reading beats while the stage remains sticky. */
export function FieldsMotion({
  sectionLabel,
  sectionLead,
  performance,
  wildlife,
  performanceImage,
  wildlifeImage,
}: FieldsMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const [activeField, setActiveField] = useState(0)
  const isDesktop = useIsDesktop()
  const reduceMotion = useReducedMotion()
  const animated = isDesktop && !reduceMotion
  const totalFields = FIELDS_SEQUENCE.totalStates
  const isPerformance = activeField < FIELDS_SEQUENCE.wildlifeStart
  const showSteps = isPerformance
    ? activeField >= FIELDS_SEQUENCE.performanceStepsStart
    : activeField >= FIELDS_SEQUENCE.wildlifeStepsStart

  useEffect(() => {
    const root = rootRef.current
    if (!root || !animated) return

    let cancelled = false
    let context: { revert: () => void } | undefined

    setActiveField(0)

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return

      context = gsap.context(() => {
        // ScrollTrigger only reads native scroll progress. The browser remains in control
        // of the scroll, so fast wheel and trackpad gestures cannot be bounced back by a
        // preventDefault/scrollTo loop.
        gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: 'top top+=25%',
            end: 'bottom bottom-=25%',
            scrub: true,
            onUpdate: (trigger) => {
              const nextField = Math.min(
                totalFields - 1,
                Math.floor(trigger.progress * totalFields),
              )
              setActiveField((currentField) =>
                currentField === nextField ? currentField : nextField,
              )
            },
          },
        })
      }, root)
    })

    return () => {
      cancelled = true
      context?.revert()
    }
  }, [animated, totalFields])

  return (
    <>
      <div ref={rootRef} className={`relative hidden ${reduceMotion ? 'lg:hidden' : 'lg:block'}`}>
        <div
          role="group"
          aria-label={sectionLabel}
          className="sticky top-[var(--fields-stage-top)] h-[var(--fields-stage-height)] overflow-hidden bg-canvas-deep"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={isPerformance ? 'performance' : 'wildlife'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.base, ease: EASE.outQuint }}
              className="absolute inset-y-0 right-0 flex w-full items-center justify-end lg:w-2/3"
            >
              <ImageFrame
                image={isPerformance ? performanceImage : wildlifeImage}
                alt={isPerformance ? performance.alt : wildlife.alt}
                sizes="(min-width: 64rem) 66vw, 100vw"
                className="h-[var(--fields-image-height)] w-full"
              />
            </motion.div>
          </AnimatePresence>

          <div className="relative z-10 grid h-full grid-cols-12 gap-grid p-gutter">
            <div className="col-span-12 flex flex-col lg:col-span-4 lg:pr-gutter">
              <div>
                <SectionLabel>{sectionLabel}</SectionLabel>
                <p className="mt-7 max-w-measure font-display text-quote text-content">
                  {sectionLead}
                </p>
              </div>

              <div className="relative mt-12 min-h-80">
                <AnimatePresence initial={false} mode="sync">
                  <motion.div
                    key={isPerformance ? 'performance-copy' : 'wildlife-copy'}
                    initial={{ opacity: 0, y: '10px' }}
                    animate={{ opacity: 1, y: '0px' }}
                    exit={{ opacity: 0, y: '-10px' }}
                    transition={{ duration: DURATION.base, ease: EASE.outQuint }}
                    className="absolute inset-0"
                  >
                    <FieldCopy
                      field={isPerformance ? performance : wildlife}
                      showSteps={showSteps}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="mt-auto w-full pt-12">
                <div className="flex items-center justify-between font-mono text-meta text-content-secondary uppercase">
                  <span className="flex items-center gap-3">
                    <FocusPoint className={isPerformance ? '' : 'opacity-40'} />
                    {performance.name}
                  </span>
                  <span className="flex items-center gap-3">
                    {wildlife.name}
                    <FocusPoint className={isPerformance ? 'opacity-40' : ''} />
                  </span>
                </div>
                <div
                  aria-label={sectionLabel}
                  aria-valuemax={totalFields - 1}
                  aria-valuemin={0}
                  aria-valuenow={activeField}
                  className="relative mt-3 h-px w-full overflow-hidden bg-line"
                  role="progressbar"
                >
                  <motion.div
                    animate={{ scaleX: activeField / (totalFields - 1) }}
                    className="absolute inset-0 origin-left bg-accent"
                    transition={{ duration: DURATION.base, ease: EASE.outQuint }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* One native viewport-sized beat per reading state. The sticky stage stays on screen
            while this runway moves underneath it, so fast scroll changes states quickly. */}
        <div aria-hidden="true">
          {Array.from({ length: totalFields }, (_, index) => (
            <div key={index} className="h-[var(--fields-runway-block-height)]" />
          ))}
        </div>
      </div>

      <RevealGroup className={`grid gap-16 ${reduceMotion ? 'lg:grid' : 'lg:hidden'}`}>
        <RevealItem index={0}>
          <SectionLabel>{sectionLabel}</SectionLabel>
          <p className="mt-7 max-w-measure font-display text-quote text-content">{sectionLead}</p>
        </RevealItem>
        <RevealItem index={1}>
          <FieldPanel {...performance} />
        </RevealItem>
        <RevealItem index={2}>
          <FieldPanel {...wildlife} />
        </RevealItem>
      </RevealGroup>
    </>
  )
}
