'use client'

import Image from 'next/image'
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { useEffect, useRef } from 'react'

import type { ParallaxLayerImages, PortfolioImage } from '@/data/portfolio'
import { useIsDesktop } from '@/hooks/use-media-query'
import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { loadGsap } from '@/lib/motion/gsap'
import { PARALLAX_RANGE, TRANSITION_PARALLAX } from '@/lib/motion/tokens'

type ParallaxScrollingProps = {
  layers: ParallaxLayerImages
  alt: string
  statement: readonly string[]
}

const PARALLAX_LAYERS = [
  { id: '1', yPercent: TRANSITION_PARALLAX.backgroundY[1] },
  { id: '2', yPercent: TRANSITION_PARALLAX.mountainY[1] },
  { id: '3', yPercent: TRANSITION_PARALLAX.statementY[1] },
  { id: '4', yPercent: TRANSITION_PARALLAX.personY[1] },
] as const

/** The Osmo composition rebuilt with its original transparent image planes. */
export function ParallaxScrolling({ layers, alt, statement }: ParallaxScrollingProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()
  const isDesktop = useIsDesktop()

  useEffect(() => {
    const root = rootRef.current
    const triggerElement = root?.querySelector('[data-parallax-layers]')
    if (reduceMotion || !isDesktop || !root || !triggerElement) return

    let cancelled = false
    let revert: (() => void) | undefined

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return

      const context = gsap.context(() => {
        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: triggerElement,
            start: '0% 0%',
            end: '100% 0%',
            scrub: 0,
          },
        })

        PARALLAX_LAYERS.forEach(({ id, yPercent }) => {
          const layer = triggerElement.querySelectorAll(`[data-parallax-layer="${id}"]`)
          timeline.to(layer, { yPercent, ease: 'none' }, 0)
        })
      }, root)

      revert = () => context.revert()
    })

    return () => {
      cancelled = true
      revert?.()
    }
  }, [isDesktop, reduceMotion])

  return (
    <>
      <div
        ref={rootRef}
        className={`relative hidden w-full overflow-hidden bg-canvas-deep ${reduceMotion ? 'lg:hidden' : 'lg:block'}`}
      >
        <section className="relative z-10 flex min-h-[var(--transition-stage-height)] items-center justify-center">
          <div className="transition-parallax-visuals">
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-0 z-20 h-px w-full bg-canvas-deep"
            />
            <div data-parallax-layers className="transition-parallax-layers">
              <ParallaxImage image={layers[0]} alt={alt} layer="1" />
              <ParallaxImage image={layers[1]} alt="" layer="2" decorative />

              <div data-parallax-layer="3" className="transition-parallax-title-layer">
                <TransitionStatement statement={statement} size="desktop" />
              </div>

              <ParallaxImage image={layers[2]} alt="" layer="4" decorative />
            </div>
            <div aria-hidden="true" className="transition-parallax-fade" />
          </div>
        </section>
        <div
          aria-hidden="true"
          className="h-[var(--transition-parallax-tail-height)] bg-canvas-deep"
        />
      </div>

      <div className={reduceMotion ? 'lg:block' : 'lg:hidden'}>
        <MobileParallaxScene
          layers={layers}
          alt={alt}
          statement={statement}
          reduceMotion={reduceMotion}
        />
      </div>
    </>
  )
}

function MobileParallaxScene({
  layers,
  alt,
  statement,
  reduceMotion,
}: {
  layers: ParallaxLayerImages
  alt: string
  statement: readonly string[]
  reduceMotion: boolean
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: rootRef,
    offset: ['start end', 'end start'],
  })
  const animate = !reduceMotion
  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    animate ? [-PARALLAX_RANGE * 0.3, PARALLAX_RANGE * 0.3] : [0, 0],
  )
  const mountainY = useTransform(
    scrollYProgress,
    [0, 1],
    animate ? [-PARALLAX_RANGE * 0.45, PARALLAX_RANGE * 0.45] : [0, 0],
  )
  const statementY = useTransform(
    scrollYProgress,
    [0, 1],
    animate ? [-PARALLAX_RANGE * 0.15, PARALLAX_RANGE * 0.15] : [0, 0],
  )
  const personY = useTransform(
    scrollYProgress,
    [0, 1],
    animate ? [-PARALLAX_RANGE * 0.6, PARALLAX_RANGE * 0.6] : [0, 0],
  )

  return (
    <div
      ref={rootRef}
      className="relative h-[var(--transition-parallax-static-height)] overflow-hidden bg-canvas-deep"
    >
      <StaticScene
        layers={layers}
        alt={alt}
        statement={statement}
        backgroundY={backgroundY}
        mountainY={mountainY}
        statementY={statementY}
        personY={personY}
      />
    </div>
  )
}

function ParallaxImage({
  image,
  alt,
  layer,
  decorative = false,
}: {
  image: PortfolioImage
  alt: string
  layer: string
  decorative?: boolean
}) {
  return (
    <div
      data-parallax-layer={layer}
      aria-hidden={decorative || undefined}
      className="transition-parallax-layer-image"
    >
      <Image src={image.src} alt={alt} fill sizes="100vw" className="object-cover" />
    </div>
  )
}

function StaticScene({
  layers,
  alt,
  statement,
  backgroundY,
  mountainY,
  statementY,
  personY,
}: {
  layers: ParallaxLayerImages
  alt: string
  statement: readonly string[]
  backgroundY: MotionValue<number>
  mountainY: MotionValue<number>
  statementY: MotionValue<number>
  personY: MotionValue<number>
}) {
  return (
    <>
      <motion.div style={{ y: backgroundY }} className="transition-parallax-mobile-layer">
        <Image src={layers[0].src} alt={alt} fill sizes="100vw" className="object-cover" />
      </motion.div>
      <motion.div style={{ y: mountainY }} className="transition-parallax-mobile-layer">
        <Image
          src={layers[1].src}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <motion.div
        style={{ y: statementY }}
        className="absolute inset-0 z-10 flex items-center justify-center px-gutter"
      >
        <TransitionStatement statement={statement} size="mobile" />
      </motion.div>
      <motion.div style={{ y: personY }} className="transition-parallax-mobile-layer z-20">
        <Image
          src={layers[2].src}
          alt=""
          aria-hidden="true"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div aria-hidden="true" className="transition-parallax-fade" />
    </>
  )
}

function TransitionStatement({
  statement,
  size,
}: {
  statement: readonly string[]
  size: 'desktop' | 'mobile'
}) {
  return (
    <p
      className={
        size === 'desktop'
          ? 'w-full px-gutter text-center font-display text-display-section text-content uppercase'
          : 'max-w-measure font-display text-quote text-content uppercase'
      }
    >
      {statement.map((line, index) => (
        <span key={line} className={index === 0 ? 'block' : 'block text-content-secondary'}>
          {line}
        </span>
      ))}
    </p>
  )
}
