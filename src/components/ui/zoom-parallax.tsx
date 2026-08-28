'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform } from 'motion/react'
import { useRef } from 'react'

import { useIsDesktop } from '@/hooks/use-media-query'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { blurProps } from '@/lib/images/blur'

export type ZoomParallaxImage = {
  src: string
  alt: string
  focalPoint?: string
}

type ZoomParallaxProps = {
  /** The desktop choreography is intentionally capped at seven frames. */
  images: readonly ZoomParallaxImage[]
  sizes?: string
}

const MAX_IMAGES = 7

/** A scroll-led contact sheet that turns a sequence of photographs into one visual beat. */
export function ZoomParallax({ images, sizes = '100vw' }: ZoomParallaxProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const isDesktop = useIsDesktop()
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  })
  const animate = isDesktop && !reduceMotion
  const scale4 = useTransform(scrollYProgress, [0, 1], animate ? [1, 4] : [1, 1])
  const scale5 = useTransform(scrollYProgress, [0, 1], animate ? [1, 5] : [1, 1])
  const scale6 = useTransform(scrollYProgress, [0, 1], animate ? [1, 6] : [1, 1])
  const scale8 = useTransform(scrollYProgress, [0, 1], animate ? [1, 8] : [1, 1])
  const scale9 = useTransform(scrollYProgress, [0, 1], animate ? [1, 9] : [1, 1])
  const scales = [scale4, scale5, scale6, scale5, scale6, scale8, scale9]
  const visibleImages = images.slice(0, MAX_IMAGES)

  return (
    <>
      <div
        ref={containerRef}
        className="relative hidden zoom-parallax-stage bg-canvas-deep lg:block"
      >
        <div className="zoom-parallax-sticky">
          {visibleImages.map((image, index) => (
            <motion.div
              key={`${image.src}-${index}`}
              style={{ scale: scales[index % scales.length] }}
              className="zoom-parallax-frame"
              data-frame-index={index}
            >
              <div className="zoom-parallax-image">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes={sizes}
                  className="object-cover"
                  style={{ objectPosition: image.focalPoint ?? 'center' }}
                  {...blurProps(image.src)}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="bleed bg-canvas-deep zoom-parallax-mobile lg:hidden">
        <div className="zoom-parallax-mobile-list">
          {visibleImages.slice(0, 4).map((image, index) => (
            <div
              key={`${image.src}-${index}`}
              className="zoom-parallax-mobile-image"
              data-frame-index={index}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="100vw"
                className="object-cover"
                style={{ objectPosition: image.focalPoint ?? 'center' }}
                {...blurProps(image.src)}
              />
            </div>
          ))}
        </div>
      </div>
    </>
  )
}
