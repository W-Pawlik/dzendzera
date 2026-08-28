'use client'

import { AnimatePresence, motion } from 'motion/react'
import { useState } from 'react'

import type { PortfolioImage } from '@/data/portfolio'
import { useHasFinePointer } from '@/hooks/use-media-query'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { DURATION, EASE } from '@/lib/motion/tokens'
import { FocusPoint } from '@/components/ui/focus-point'
import { ImageFrame } from '@/components/ui/image-frame'
import { SmoothScrollLink } from '@/components/ui/smooth-scroll-link'

type StoryItem = {
  category: string
  title: string
  year: string
}

type SelectedStoriesProps = {
  items: readonly StoryItem[]
  images: readonly PortfolioImage[]
  imageAlts: readonly string[]
  storyHref: string
}

/** A story index with a calm desktop preview and complete mobile fallback. */
export function SelectedStories({ items, images, imageAlts, storyHref }: SelectedStoriesProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const hasFinePointer = useHasFinePointer()
  const reduceMotion = useReducedMotion()
  const previewEnabled = hasFinePointer && !reduceMotion
  const previewIndex = activeIndex ?? 0
  const activeImage = images[previewIndex % images.length]!

  return (
    <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-grid">
      <ol className="border-t border-line lg:col-span-5">
        {items.map((item, index) => {
          const image = images[index % images.length]!
          const imageAlt = imageAlts[index % imageAlts.length] ?? ''
          const active = activeIndex === index

          return (
            <li
              key={`${item.category}-${item.title}`}
              className="group border-b border-line"
              onPointerEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
            >
              <SmoothScrollLink
                href={storyHref}
                className="grid grid-cols-[1fr_auto] items-center gap-4 py-5 md:grid-cols-[1fr_auto_auto]"
              >
                <span className="flex items-center gap-3 font-display text-display-card transition-transform duration-[var(--duration-fast)] group-hover:translate-x-1 group-focus-visible:translate-x-1">
                  <FocusPoint
                    className={
                      active
                        ? 'opacity-100 transition-opacity duration-[var(--duration-fast)]'
                        : 'opacity-0 transition-opacity duration-[var(--duration-fast)]'
                    }
                  />
                  {item.title}
                </span>
                <span className="font-mono text-meta text-content-tertiary uppercase">
                  {item.category}
                </span>
                <span className="font-mono text-meta text-content-tertiary">{item.year}</span>
              </SmoothScrollLink>
              <div className="pb-5 lg:hidden">
                <ImageFrame image={image} alt={imageAlt} sizes="92vw" className="aspect-[3/2]" />
              </div>
            </li>
          )
        })}
      </ol>
      <div className="relative hidden min-h-[32rem] lg:col-span-6 lg:col-start-7 lg:block">
        {previewEnabled ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={activeImage.id}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -8 }}
              transition={{ duration: DURATION.base, ease: EASE.outQuart }}
              className="absolute inset-0"
            >
              <ImageFrame
                image={activeImage}
                alt={imageAlts[previewIndex % imageAlts.length] ?? ''}
                sizes="42vw"
                className="aspect-[3/2] size-full"
              />
            </motion.div>
          </AnimatePresence>
        ) : (
          <ImageFrame
            image={activeImage}
            alt={imageAlts[previewIndex % imageAlts.length] ?? ''}
            sizes="42vw"
            className="aspect-[3/2] size-full"
          />
        )}
      </div>
    </div>
  )
}
