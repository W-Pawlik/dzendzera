'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

import { Reveal } from '@/components/motion/reveal'
import { ImageFrame } from '@/components/ui/image-frame'
import type { PortfolioImage } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { cn } from '@/lib/utils/cn'

type WildlifeImageMotionProps = {
  image: PortfolioImage
  alt: string
  sizes: string
  className: string
  mode: 'parallax' | 'reveal' | 'static'
}

/** Wildlife deliberately mixes moving, revealed and completely still photographs. */
export function WildlifeImageMotion({
  image,
  alt,
  sizes,
  className,
  mode,
}: WildlifeImageMotionProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ['start end', 'end start'],
  })
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    mode === 'parallax' && !reduceMotion ? ['2%', '-2%'] : ['0%', '0%'],
  )
  const frame = (
    <ImageFrame image={image} alt={alt} sizes={sizes} className={cn('size-full', className)} />
  )

  return (
    <div ref={rootRef} className="relative">
      {mode === 'reveal' ? (
        <Reveal>{frame}</Reveal>
      ) : (
        <motion.div style={{ y }}>{frame}</motion.div>
      )}
    </div>
  )
}
