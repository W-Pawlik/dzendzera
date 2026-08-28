'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useEffect, useRef, useState } from 'react'

import { FieldPanel, type FieldPanelProps } from '@/components/sections/field-panel'
import { FocusPoint } from '@/components/ui/focus-point'
import { ImageFrame } from '@/components/ui/image-frame'
import { SectionLabel } from '@/components/ui/section-label'
import type { PortfolioImage } from '@/data/portfolio'
import { FIELDS_SEQUENCE, DURATION, EASE } from '@/lib/motion/tokens'
import { useReducedMotion } from '@/hooks/use-reduced-motion'

type FieldsMotionProps = {
  sectionLabel: string
  sectionLead: string
  performance: FieldPanelProps
  wildlife: FieldPanelProps
  performanceImage: PortfolioImage
  wildlifeImage: PortfolioImage
}

function FieldCopy({ field, visibleSteps }: { field: FieldPanelProps; visibleSteps: number }) {
  return (
    <div className="max-w-measure text-content">
      <p className="flex items-center gap-3 font-mono text-meta text-content-secondary uppercase">
        <FocusPoint />
        {field.descriptor}
      </p>
      <h2 className="mt-4 font-display text-display-project">{field.name}</h2>
      <p className="mt-4 max-w-measure text-body text-content-secondary">{field.body}</p>
      <ul className="mt-8 space-y-3 border-l border-accent/60 pl-4 font-mono text-meta text-content uppercase">
        <AnimatePresence initial={false}>
          {field.steps.slice(0, visibleSteps).map((step) => (
            <motion.li
              key={step}
              initial={{ opacity: 0, y: '10px' }}
              animate={{ opacity: 1, y: '0px' }}
              transition={{ duration: DURATION.reveal, ease: EASE.outQuint }}
            >
              {step}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </div>
  )
}

/** Discrete wheel gestures reveal six beats; motion only animates each state change. */
export function FieldsMotion({
  sectionLabel,
  sectionLead,
  performance,
  wildlife,
  performanceImage,
  wildlifeImage,
}: FieldsMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const activeStepRef = useRef(0)
  const gestureLockedRef = useRef(false)
  const unlockTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const [activeStep, setActiveStep] = useState(0)
  const reduceMotion = useReducedMotion()
  const isPerformance = activeStep < FIELDS_SEQUENCE.wildlifeStart
  const visiblePerformanceSteps = Math.min(activeStep, FIELDS_SEQUENCE.performanceSteps)
  const visibleWildlifeSteps = Math.max(0, activeStep - FIELDS_SEQUENCE.performanceSteps)

  useEffect(() => {
    activeStepRef.current = activeStep
  }, [activeStep])

  useEffect(() => {
    const element = rootRef.current
    if (!element || reduceMotion) return

    const handleWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) < 4) return

      const stage = stageRef.current
      if (!stage) return

      const frame = stage.getBoundingClientRect()
      const frameFitsViewport =
        frame.top <= window.innerHeight * FIELDS_SEQUENCE.activationTopRatio &&
        frame.bottom >= window.innerHeight * FIELDS_SEQUENCE.activationBottomRatio

      if (!frameFitsViewport) return

      const direction = event.deltaY > 0 ? 1 : -1
      const nextStep = activeStepRef.current + direction
      const atBoundary = nextStep < 0 || nextStep > FIELDS_SEQUENCE.totalSteps

      if (atBoundary) return

      event.preventDefault()
      if (gestureLockedRef.current) return

      gestureLockedRef.current = true
      activeStepRef.current = nextStep
      setActiveStep(nextStep)
      unlockTimerRef.current = setTimeout(() => {
        gestureLockedRef.current = false
      }, FIELDS_SEQUENCE.gestureLockMs)
    }

    // Listen at the viewport level: the pointer may be over the sticky navbar or an
    // image, but the active sequence still owns the wheel gesture.
    window.addEventListener('wheel', handleWheel, { passive: false, capture: true })

    return () => {
      window.removeEventListener('wheel', handleWheel, true)
      if (unlockTimerRef.current) clearTimeout(unlockTimerRef.current)
    }
  }, [reduceMotion])

  return (
    <>
      <div
        ref={rootRef}
        className={`relative hidden min-h-[var(--fields-stage-height)] ${reduceMotion ? 'lg:hidden' : 'lg:block'}`}
      >
        <div
          ref={stageRef}
          role="group"
          aria-label={sectionLabel}
          className="sticky top-[var(--navbar-height-scrolled)] h-[calc(100svh-var(--navbar-height-scrolled))] overflow-hidden bg-canvas-deep"
        >
          <AnimatePresence initial={false} mode="sync">
            <motion.div
              key={isPerformance ? 'performance' : 'wildlife'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: DURATION.reveal, ease: EASE.outQuint }}
              className="absolute inset-y-0 right-0 w-full lg:w-2/3"
            >
              <ImageFrame
                image={isPerformance ? performanceImage : wildlifeImage}
                alt={isPerformance ? performance.alt : wildlife.alt}
                sizes="(min-width: 64rem) 66vw, 100vw"
                className="size-full"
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
                <AnimatePresence initial={false} mode="wait">
                  <motion.div
                    key={isPerformance ? 'performance-copy' : 'wildlife-copy'}
                    initial={{ opacity: 0, y: '10px' }}
                    animate={{ opacity: 1, y: '0px' }}
                    exit={{ opacity: 0, y: '-10px' }}
                    transition={{ duration: DURATION.reveal, ease: EASE.outQuint }}
                    className="absolute inset-0"
                  >
                    <FieldCopy
                      field={isPerformance ? performance : wildlife}
                      visibleSteps={isPerformance ? visiblePerformanceSteps : visibleWildlifeSteps}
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
                  aria-valuemax={FIELDS_SEQUENCE.totalSteps}
                  aria-valuemin={0}
                  aria-valuenow={activeStep}
                  className="relative mt-3 h-px w-full overflow-hidden bg-line"
                  role="progressbar"
                >
                  <motion.div
                    animate={{ scaleX: activeStep / FIELDS_SEQUENCE.totalSteps }}
                    className="absolute inset-0 origin-left bg-accent"
                    transition={{ duration: DURATION.reveal, ease: EASE.outQuint }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* A minimal release lane lets sticky reach its pin position before the next
            native wheel gesture exits the section at either boundary. */}
        <div aria-hidden="true" className="h-px" />
      </div>

      <div className={`grid gap-16 ${reduceMotion ? 'lg:grid' : 'lg:hidden'}`}>
        <div>
          <SectionLabel>{sectionLabel}</SectionLabel>
          <p className="mt-7 max-w-measure font-display text-quote text-content">{sectionLead}</p>
        </div>
        <FieldPanel {...performance} />
        <FieldPanel {...wildlife} />
      </div>
    </>
  )
}
