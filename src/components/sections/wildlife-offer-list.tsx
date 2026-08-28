'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import { ButtonLink, CtaArrow } from '@/components/ui/button'
import { FocusPoint } from '@/components/ui/focus-point'
import { ImageFrame } from '@/components/ui/image-frame'
import type { PortfolioImage } from '@/data/portfolio'
import { useHasFinePointer } from '@/hooks/use-media-query'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { DURATION, EASE } from '@/lib/motion/tokens'

type WildlifeOfferRow = {
  title: string
  body: string
  cta: string
}

type WildlifeOfferListProps = {
  rows: readonly WildlifeOfferRow[]
  images: readonly PortfolioImage[]
  imageAlts: readonly string[]
  contactHref: string
}

/** A slower, editorial counterpart to the more energetic Performance offer list. */
export function WildlifeOfferList({
  rows,
  images,
  imageAlts,
  contactHref,
}: WildlifeOfferListProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const hasFinePointer = useHasFinePointer()
  const reduceMotion = useReducedMotion()
  const previewEnabled = hasFinePointer && !reduceMotion
  const activeImage = images[activeIndex % images.length]!

  return (
    <div className="relative">
      <div className="grid gap-12 lg:grid-cols-[1fr_32vw] lg:gap-16">
        <div className="border-t border-line">
          {rows.map((row, index) => {
            const image = images[index % images.length]!
            const imageAlt = imageAlts[index % imageAlts.length] ?? ''
            const isActive = activeIndex === index

            return (
              <article
                key={row.title}
                className="group border-b border-line pt-5 pb-8"
                onPointerEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
              >
                <div className="flex items-center gap-3">
                  <FocusPoint
                    className={
                      isActive
                        ? 'opacity-100 transition-opacity duration-[var(--duration-slow)]'
                        : 'opacity-0 transition-opacity duration-[var(--duration-slow)]'
                    }
                  />
                  <h3 className="font-display text-display-project transition-transform duration-[var(--duration-slow)] group-focus-within:translate-x-1.5 group-hover:translate-x-1.5">
                    {row.title}
                  </h3>
                </div>
                <div className="mt-6 grid gap-5 lg:hidden">
                  <ImageFrame image={image} alt={imageAlt} sizes="92vw" className="aspect-[3/2]" />
                  <p className="max-w-measure text-body text-content-secondary">{row.body}</p>
                </div>
                <p className="mt-6 hidden max-w-measure text-body text-content-secondary lg:block">
                  {row.body}
                </p>
                <ButtonLink href={contactHref} variant="quiet" className="mt-7">
                  {row.cta}
                  <CtaArrow />
                </ButtonLink>
              </article>
            )
          })}
        </div>
        <div className="relative hidden min-h-[24rem] lg:block">
          {previewEnabled ? (
            <AnimatePresence mode="wait">
              <motion.div
                key={activeImage.id}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: DURATION.slow, ease: EASE.outQuint }}
                className="absolute inset-0"
              >
                <ImageFrame
                  image={activeImage}
                  alt={imageAlts[activeIndex % imageAlts.length] ?? ''}
                  sizes="32vw"
                  className="aspect-[3/2] size-full"
                />
              </motion.div>
            </AnimatePresence>
          ) : (
            <ImageFrame
              image={activeImage}
              alt={imageAlts[activeIndex % imageAlts.length] ?? ''}
              sizes="32vw"
              className="aspect-[3/2] size-full"
            />
          )}
        </div>
      </div>
    </div>
  )
}
