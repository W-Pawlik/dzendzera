'use client'

import { motion, useMotionValueEvent, useScroll } from 'motion/react'
import type { ReactNode } from 'react'
import { useState } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { DURATION, EASE, NAVBAR_SCROLL } from '@/lib/motion/tokens'

type NavbarMotionProps = {
  children: ReactNode
}

/** Hides the navbar only on meaningful downward travel and restores it on upward travel. */
export function NavbarMotion({ children }: NavbarMotionProps) {
  const { scrollY } = useScroll()
  const reduceMotion = useReducedMotion()
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useMotionValueEvent(scrollY, 'change', (current) => {
    const previous = scrollY.getPrevious() ?? current
    setScrolled(current > NAVBAR_SCROLL.scrolledThreshold)

    if (reduceMotion) {
      setHidden(false)
      return
    }

    if (
      current < NAVBAR_SCROLL.scrolledThreshold ||
      current < previous - NAVBAR_SCROLL.directionThreshold
    ) {
      setHidden(false)
    } else if (
      current > NAVBAR_SCROLL.hideThreshold &&
      current > previous + NAVBAR_SCROLL.directionThreshold
    ) {
      setHidden(true)
    }
  })

  return (
    <motion.header
      animate={{ y: hidden ? '-100%' : '0%' }}
      transition={{ duration: DURATION.base, ease: EASE.outQuart }}
      data-scrolled={scrolled || undefined}
      className="sticky top-0 z-40 border-b border-transparent bg-transparent transition-colors duration-[var(--duration-base)] data-[scrolled=true]:border-line data-[scrolled=true]:bg-canvas/95"
    >
      {children}
    </motion.header>
  )
}
