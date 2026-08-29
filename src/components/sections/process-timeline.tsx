'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

import { FocusPoint } from '@/components/ui/focus-point'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { PROCESS_TIMELINE } from '@/lib/motion/tokens'

type ProcessStep = {
  title: string
  body: string
}

type ProcessTimelineProps = {
  steps: readonly ProcessStep[]
}

/** A quiet progress line: the point travels, while each process step gains contrast. */
export function ProcessTimeline({ steps }: ProcessTimelineProps) {
  const rootRef = useRef<HTMLOListElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ['start 75%', 'end 35%'],
  })
  const progress = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [0, 1])
  const markerPosition = useTransform(progress, [0, 1], ['0%', '100%'])

  return (
    <ol
      ref={rootRef}
      className="relative mt-16 grid grid-cols-1 border-l border-line-invert-strong md:grid-cols-4 md:border-t md:border-l-0 md:border-line-invert-strong"
    >
      <motion.span
        aria-hidden="true"
        style={{ scaleY: progress }}
        className="absolute top-0 bottom-0 left-[-1px] w-px origin-top bg-accent md:hidden"
      />
      <motion.span
        aria-hidden="true"
        style={{ scaleX: progress }}
        className="absolute top-[-1px] right-0 left-0 hidden h-px origin-left bg-accent md:block"
      />
      <motion.span
        aria-hidden="true"
        style={{ top: markerPosition }}
        className="absolute left-[-0.3rem] md:hidden"
      >
        <FocusPoint />
      </motion.span>
      <motion.span
        aria-hidden="true"
        style={{ left: markerPosition }}
        className="absolute top-[-0.3rem] hidden -translate-x-1/2 md:block"
      >
        <FocusPoint />
      </motion.span>
      {steps.map((step, index) => (
        <ProcessStep
          key={step.title}
          step={step}
          index={index}
          count={steps.length}
          progress={progress}
        />
      ))}
    </ol>
  )
}

function ProcessStep({
  step,
  index,
  count,
  progress,
}: {
  step: ProcessStep
  index: number
  count: number
  progress: ReturnType<typeof useScroll>['scrollYProgress']
}) {
  const start = index / count
  const end = Math.min((index + 1) / count, 1)
  const opacity = useTransform(progress, [start, end], [PROCESS_TIMELINE.restOpacity, 1])
  const y = useTransform(progress, [start, end], [PROCESS_TIMELINE.bodyOffset, '0px'])

  return (
    <motion.li
      style={{ opacity }}
      className="relative border-b border-line-invert-strong py-6 pl-7 last:border-b-0 md:border-r md:border-b-0 md:py-7 md:pl-5 md:first:border-l"
    >
      <motion.h3 style={{ y }} className="font-display text-display-card text-content-invert">
        {step.title}
      </motion.h3>
      <motion.p style={{ y }} className="mt-5 text-body text-content-invert-secondary">
        {step.body}
      </motion.p>
    </motion.li>
  )
}
