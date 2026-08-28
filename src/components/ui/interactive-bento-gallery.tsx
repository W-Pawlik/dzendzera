'use client'

import { useState } from 'react'

import { ImageFrame } from '@/components/ui/image-frame'
import { LineIcon } from '@/components/ui/line-icon'
import { Overlay } from '@/components/ui/overlay'
import type { PortfolioImage } from '@/data/portfolio'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { cn } from '@/lib/utils/cn'

export type BentoGalleryItem = {
  id: string
  image: PortfolioImage
  alt: string
  label: string
}

type InteractiveBentoGalleryProps = {
  items: readonly BentoGalleryItem[]
  dialogLabel: string
  openLabel: string
  closeLabel: string
}

/** A quiet, image-led bento gallery with an accessible lightbox for field work. */
export function InteractiveBentoGallery({
  items,
  dialogLabel,
  openLabel,
  closeLabel,
}: InteractiveBentoGalleryProps) {
  const [selectedItem, setSelectedItem] = useState<BentoGalleryItem | null>(null)
  const reduceMotion = useReducedMotion()

  return (
    <>
      <div className="columns-1 gap-grid sm:columns-2 lg:columns-4">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={`${openLabel}: ${item.label}`}
            onClick={() => setSelectedItem(item)}
            className="group relative mb-grid block w-full cursor-pointer break-inside-avoid overflow-hidden bg-surface text-left"
            style={{ aspectRatio: `${item.image.width} / ${item.image.height}` }}
          >
            <ImageFrame
              image={item.image}
              alt={item.alt}
              sizes="(min-width: 64rem) 24vw, 48vw"
              className="size-full"
              imageClassName="transition-transform duration-[var(--duration-slow)] ease-out-quint group-hover:scale-[1.015]"
            />
            <span
              className={cn(
                'pointer-events-none absolute inset-0 flex items-end justify-between bg-canvas/70 p-4 opacity-0 transition-opacity duration-[var(--duration-fast)] group-hover:opacity-100 group-focus-visible:opacity-100',
                reduceMotion && 'opacity-100',
              )}
            >
              <span className="font-mono text-meta text-content uppercase">{item.label}</span>
              <LineIcon name="arrow-up-right" className="text-content" />
            </span>
          </button>
        ))}
      </div>

      <Overlay
        open={selectedItem !== null}
        onClose={() => setSelectedItem(null)}
        label={dialogLabel}
        className="overflow-hidden md:inset-4 md:left-4 md:w-auto"
      >
        {selectedItem && (
          <>
            <button
              type="button"
              aria-label={closeLabel}
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-10 cursor-pointer rounded-control border border-line p-3 text-content transition-colors duration-[var(--duration-fast)] hover:border-content hover:text-accent md:top-5 md:right-5"
            >
              <LineIcon name="close" />
            </button>
            <div className="relative flex h-full min-h-0 flex-col md:grid md:grid-cols-[minmax(0,1fr)_var(--wildlife-lightbox-aside-width)] md:gap-8">
              <div className="order-2 flex min-h-0 flex-1 items-center justify-center md:order-1 md:min-h-0">
                <ImageFrame
                  image={selectedItem.image}
                  alt={selectedItem.alt}
                  sizes="(min-width: 64rem) 86vw, 92vw"
                  className="size-full"
                  imageClassName="object-contain"
                />
              </div>
              <div className="order-1 flex shrink-0 flex-col border-b border-line pb-5 md:order-2 md:border-b-0 md:border-l md:pb-0 md:pl-8">
                <div className="pr-14 md:pr-0">
                  <p className="font-mono text-meta text-content-tertiary uppercase">
                    {dialogLabel}
                  </p>
                  <h2 className="mt-3 font-display text-display-card text-content">
                    {selectedItem.label}
                  </h2>
                </div>
                <div className="mt-5 grid grid-cols-5 gap-2 md:mt-auto md:grid-cols-2">
                  {items.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`${openLabel}: ${item.label}`}
                      onClick={() => setSelectedItem(item)}
                      className={cn(
                        'relative size-12 shrink-0 cursor-pointer overflow-hidden border border-line opacity-60 transition-[opacity,border-color] duration-[var(--duration-fast)] hover:border-content hover:opacity-100',
                        selectedItem.id === item.id && 'border-accent opacity-100',
                      )}
                    >
                      <ImageFrame
                        image={item.image}
                        alt=""
                        sizes="3rem"
                        className="size-full"
                        imageClassName="object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </Overlay>
    </>
  )
}
