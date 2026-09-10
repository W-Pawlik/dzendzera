'use client'

import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

import { FocusPoint } from '@/components/ui/focus-point'
import { ImageFrame } from '@/components/ui/image-frame'
import type { PortfolioImage } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import type { Dictionary } from '@/i18n/dictionaries'

type GalleryCopy = Dictionary['home']['performance']['gallery']
type ImageCopy = Dictionary['home']['images']

type PerformanceContactSheetProps = {
  copy: GalleryCopy
  images: readonly PortfolioImage[]
  imageCopy: ImageCopy
}

/**
 * Desktop signature sequence: vertical input moves a long, un-snapped contact sheet.
 * The mobile branch intentionally stays a native horizontal rail.
 */
export function PerformanceContactSheet({ copy, images, imageCopy }: PerformanceContactSheetProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ['start start', 'end end'],
  })
  const trackX = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? ['0vw', '0vw'] : ['0vw', '-228vw'],
  )
  const progressScale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 1])
  const progressLeft = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? ['0%', '0%'] : ['0%', '100%'],
  )

  return (
    <>
      <div ref={rootRef} className="relative hidden min-h-[300svh] lg:block">
        <div
          className={`sticky top-[var(--navbar-height-scrolled)] h-[calc(100svh-var(--navbar-height-scrolled))] ${reduceMotion ? 'overflow-x-auto' : 'overflow-hidden'}`}
        >
          <div className="absolute inset-x-0 top-0 z-10 flex items-center justify-start px-gutter py-6 font-mono text-section-label text-content-tertiary uppercase">
            <span className="flex items-center gap-3">
              <FocusPoint />
              {copy.label}
            </span>
            <span aria-hidden="true" />
          </div>
          <motion.div
            style={{ x: trackX }}
            className="flex h-full w-max items-center gap-grid px-gutter"
          >
            {images.map((image, index) => (
              <ContactSheetFrame
                key={image.id}
                image={image}
                index={index}
                alt={imageCopy[image.altKey]}
                progress={scrollYProgress}
                reduceMotion={reduceMotion}
              />
            ))}
            <div className="flex w-[52vw] min-w-[28rem] shrink-0 flex-col justify-center px-[8vw]">
              <p className="max-w-measure font-display text-quote text-content">
                {copy.pause[0]}
                <br />
                {copy.pause[1]}
              </p>
            </div>
          </motion.div>
          <div className="absolute inset-x-gutter bottom-8 h-px bg-line">
            <motion.div
              style={{ scaleX: progressScale }}
              className="h-full origin-left bg-accent"
            />
            <motion.div
              style={{ left: progressLeft }}
              className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
            >
              <FocusPoint className="size-2.5" />
            </motion.div>
          </div>
        </div>
      </div>
      <div className="relative bleed pb-3 lg:hidden">
        <div className="pointer-events-none absolute inset-x-gutter top-0 z-10 flex items-center gap-3 py-6 font-mono text-section-label text-content-tertiary uppercase">
          <FocusPoint />
          {copy.label}
        </div>
        <div className="no-scrollbar touch-pan-x overflow-x-auto overscroll-x-contain">
          <div className="flex w-max snap-x snap-mandatory items-end gap-grid px-gutter pt-14">
            {images.map((image, index) => (
              <figure key={image.id} className="w-[72vw] min-w-[18rem] shrink-0 snap-start">
                <ImageFrame
                  image={image}
                  alt={imageCopy[image.altKey]}
                  sizes="88vw"
                  className={index === 1 ? 'aspect-[4/5]' : 'aspect-[3/2]'}
                />
                <figcaption className="mt-3 flex justify-between font-mono text-meta text-content-tertiary uppercase">
                  <span>{image.category}</span>
                </figcaption>
              </figure>
            ))}
            <p className="flex w-[70vw] min-w-[20rem] shrink-0 items-center py-24 font-display text-quote text-content">
              {copy.pause[0]} {copy.pause[1]}
            </p>
          </div>
        </div>
      </div>
    </>
  )
}

function ContactSheetFrame({
  image,
  index,
  alt,
  progress,
  reduceMotion,
}: {
  image: PortfolioImage
  index: number
  alt: string
  progress: ReturnType<typeof useScroll>['scrollYProgress']
  reduceMotion: boolean
}) {
  const internalX = useTransform(
    progress,
    [0, 1],
    reduceMotion || index % 4 === 2 ? ['0%', '0%'] : ['-2%', '2%'],
  )

  return (
    <figure
      className={`group shrink-0 ${index % 4 === 2 ? 'w-[28vw] min-w-64' : index % 4 === 3 ? 'w-[60vw] min-w-[20rem]' : 'w-[45vw] min-w-[18rem]'}`}
    >
      <motion.div style={{ x: internalX }}>
        <ImageFrame
          image={image}
          alt={alt}
          sizes="60vw"
          className={index % 4 === 2 ? 'aspect-[4/5]' : 'aspect-[3/2]'}
          imageClassName="group-hover:scale-[1.015]"
        />
      </motion.div>
      <figcaption className="mt-3 flex justify-between font-mono text-meta text-content-tertiary uppercase">
        <span>{image.category}</span>
      </figcaption>
    </figure>
  )
}
