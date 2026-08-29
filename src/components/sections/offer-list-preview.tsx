'use client'

import Image from 'next/image'
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react'
import { useCallback, useRef, useState, type PointerEvent } from 'react'

import { Button, ButtonLink, CtaArrow } from '@/components/ui/button'
import { FocusPoint } from '@/components/ui/focus-point'
import { Overlay } from '@/components/ui/overlay'
import type { PortfolioImage } from '@/data/portfolio'
import { useHasFinePointer } from '@/hooks/use-media-query'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { DURATION, EASE, LIST_PREVIEW } from '@/lib/motion/tokens'
import { blurProps } from '@/lib/images/blur'

type OfferRow = {
  title: string
  meta: string
  body: string
  price: string
  cta: string
}

type OfferListPreviewProps = {
  rows: readonly OfferRow[]
  images: readonly PortfolioImage[]
  imageAlts: readonly string[]
  contactHref: string
  drawerLabel: string
  drawerClose: string
}

/**
 * Offer rows stay useful without hover. On a fine pointer, the active row reveals the
 * matching photograph beside the cursor; keyboard focus anchors the same preview to the
 * row, and small screens keep the photograph inside the opened details.
 */
export function OfferListPreview({
  rows,
  images,
  imageAlts,
  contactHref,
  drawerLabel,
  drawerClose,
}: OfferListPreviewProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const hasFinePointer = useHasFinePointer()
  const reduceMotion = useReducedMotion()
  const previewEnabled = hasFinePointer && !reduceMotion
  const drawerEnabled = hasFinePointer
  const listRef = useRef<HTMLDivElement>(null)
  const pointerX = useMotionValue(0)
  const pointerY = useMotionValue(0)
  const x = useSpring(pointerX, LIST_PREVIEW.spring)
  const y = useSpring(pointerY, LIST_PREVIEW.spring)

  const setPositionFromPointer = (event: PointerEvent<HTMLDivElement>, jump = false) => {
    if (!previewEnabled) return
    const bounds = event.currentTarget.getBoundingClientRect()
    const position = clampToList(
      event.clientX - bounds.left + LIST_PREVIEW.cursorGap,
      event.clientY - bounds.top - LIST_PREVIEW.height / 2,
      bounds,
    )

    if (jump) {
      x.jump(position.x)
      y.jump(position.y)
    } else {
      pointerX.set(position.x)
      pointerY.set(position.y)
    }
  }

  const anchorToRow = (row: HTMLElement) => {
    const bounds = listRef.current?.getBoundingClientRect()
    if (!previewEnabled || !bounds) return
    const rowBounds = row.getBoundingClientRect()
    const position = clampToList(
      bounds.width - LIST_PREVIEW.width - LIST_PREVIEW.focusInset,
      rowBounds.top - bounds.top + rowBounds.height / 2 - LIST_PREVIEW.height / 2,
      bounds,
    )

    x.jump(position.x)
    y.jump(position.y)
  }

  const activeImage = activeIndex === null ? null : images[activeIndex % images.length]
  const drawerRow = openIndex === null ? null : rows[openIndex]
  const closeDrawer = useCallback(() => setOpenIndex(null), [])

  return (
    <div className="relative">
      <div
        ref={listRef}
        className="border-t border-line-invert-strong"
        onPointerEnter={(event) => setPositionFromPointer(event, true)}
        onPointerMove={(event) => setPositionFromPointer(event)}
        onPointerLeave={() => setActiveIndex(null)}
      >
        {rows.map((row, index) => {
          const image = images[index % images.length]!
          const imageAlt = imageAlts[index % imageAlts.length] ?? ''

          return (
            <details
              key={row.title}
              className="group border-b border-line-invert-strong py-6 open:bg-content-invert/5 md:py-8"
              onPointerEnter={() => setActiveIndex(index)}
              onFocus={(event) => {
                setActiveIndex(index)
                anchorToRow(event.currentTarget)
              }}
              onBlur={() => setActiveIndex(null)}
            >
              <summary
                onClick={(event) => {
                  if (!drawerEnabled) return
                  event.preventDefault()
                  setOpenIndex(index)
                }}
                className="grid min-w-0 cursor-pointer list-none grid-cols-1 items-start gap-3 marker:hidden md:grid-cols-12 md:gap-grid"
              >
                <span className="min-w-0 md:col-span-8 md:col-start-1">
                  <span className="flex items-center gap-3 font-display text-display-project transition-transform duration-[var(--duration-fast)] group-focus-within:translate-x-2 group-hover:translate-x-2">
                    <FocusPoint
                      className={
                        activeIndex === index
                          ? 'size-1.5 opacity-100 transition-opacity duration-[var(--duration-fast)]'
                          : 'size-1.5 opacity-0 transition-opacity duration-[var(--duration-fast)]'
                      }
                    />
                    {row.title}
                  </span>
                  <span className="mt-2 block font-mono text-meta text-content-invert-secondary uppercase">
                    {row.meta}
                  </span>
                </span>
                <span className="max-w-full text-left font-mono text-meta break-words text-content-invert-secondary transition-transform duration-[var(--duration-fast)] group-focus-within:-translate-x-1 group-hover:-translate-x-1 md:col-span-3 md:col-start-10 md:text-right">
                  {row.price}
                </span>
              </summary>
              <div className="mt-6 grid gap-5 pl-8 md:grid-cols-12 md:gap-grid md:pl-0">
                <div className="relative aspect-video overflow-hidden md:hidden">
                  <Image
                    src={image.src}
                    alt={imageAlt}
                    fill
                    sizes="100vw"
                    {...blurProps(image.src)}
                    className="object-cover"
                  />
                </div>
                <p className="max-w-measure text-body text-content-invert-secondary md:col-span-7 md:col-start-2">
                  {row.body}
                </p>
                <ButtonLink
                  href={contactHref}
                  variant="invert"
                  className="md:col-span-3 md:col-start-10 md:justify-self-end"
                >
                  {row.cta}
                  <CtaArrow />
                </ButtonLink>
              </div>
            </details>
          )
        })}
      </div>
      {previewEnabled && (
        <AnimatePresence>
          {activeImage && (
            <motion.div
              key={activeImage.id}
              aria-hidden="true"
              style={{ x, y, width: LIST_PREVIEW.width, height: LIST_PREVIEW.height }}
              initial={{ opacity: 0, scale: LIST_PREVIEW.initialScale }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: LIST_PREVIEW.exitScale }}
              transition={{ duration: DURATION.base, ease: EASE.outQuart }}
              className="pointer-events-none absolute top-0 left-0 hidden overflow-hidden lg:block"
            >
              <Image
                src={activeImage.src}
                alt=""
                fill
                sizes={`${LIST_PREVIEW.width}px`}
                className="object-cover"
              />
            </motion.div>
          )}
        </AnimatePresence>
      )}
      {drawerRow && (
        <Overlay
          open
          onClose={closeDrawer}
          label={drawerLabel}
          className="bg-canvas-invert text-content-invert"
        >
          <div className="flex min-h-full flex-col">
            <div className="flex items-center justify-between gap-6 border-b border-line-invert-strong pb-5">
              <span className="font-mono text-meta text-content-invert-secondary">
                {drawerLabel}
              </span>
              <Button variant="invert" onClick={closeDrawer}>
                {drawerClose}
              </Button>
            </div>
            <div className="flex flex-1 flex-col justify-center py-16">
              <FocusPoint />
              <h2 className="mt-6 max-w-measure font-display text-display-project">
                {drawerRow.title}
              </h2>
              <p className="mt-4 font-mono text-meta text-content-invert-secondary uppercase">
                {drawerRow.meta}
              </p>
              <p className="mt-8 max-w-measure text-body-lg text-content-invert-secondary">
                {drawerRow.body}
              </p>
              <p className="mt-8 font-mono text-meta text-content-invert-secondary">
                {drawerRow.price}
              </p>
              <ButtonLink href={contactHref} variant="invert" className="mt-10 self-start">
                {drawerRow.cta}
                <CtaArrow />
              </ButtonLink>
            </div>
          </div>
        </Overlay>
      )}
    </div>
  )
}

function clampToList(x: number, y: number, bounds: DOMRect) {
  return {
    x: Math.min(Math.max(x, 0), Math.max(bounds.width - LIST_PREVIEW.width, 0)),
    y: Math.min(Math.max(y, 0), Math.max(bounds.height - LIST_PREVIEW.height, 0)),
  }
}
