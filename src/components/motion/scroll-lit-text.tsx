'use client'

import { useEffect, useRef } from 'react'

import { useReducedMotion } from '@/hooks/use-reduced-motion'
import { loadGsap } from '@/lib/motion/gsap'
import { SCROLL_LIT } from '@/lib/motion/tokens'
import { cn } from '@/lib/utils/cn'

type ScrollLitTextProps = {
  /** One entry per visual line. Words inside a line light up in reading order. */
  lines: readonly string[]
  as?: 'h2' | 'p'
  size?: 'statement' | 'section'
  className?: string
}

/**
 * A single signature scroll moment: words move from the dim token to the full content
 * token as the statement passes through the viewport. The DOM keeps real text for a11y.
 */
export function ScrollLitText({
  lines,
  as: Tag = 'h2',
  size = 'statement',
  className,
}: ScrollLitTextProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const reduceMotion = useReducedMotion()

  useEffect(() => {
    const root = rootRef.current
    if (reduceMotion || !root) return

    const words = root.querySelectorAll('[data-scroll-lit-word]')
    if (words.length === 0) return

    let cancelled = false
    let revert: (() => void) | undefined

    void loadGsap().then(({ gsap }) => {
      if (cancelled) return

      const context = gsap.context(() => {
        gsap.set(words, { color: 'var(--color-content-dim)' })

        const timeline = gsap.timeline({
          scrollTrigger: {
            trigger: root,
            start: SCROLL_LIT.start,
            end: SCROLL_LIT.end,
            scrub: SCROLL_LIT.scrub,
          },
        })

        timeline.to(words, {
          color: 'var(--color-content)',
          ease: 'none',
          stagger: SCROLL_LIT.stagger,
        })
      }, root)

      revert = () => context.revert()
    })

    return () => {
      cancelled = true
      revert?.()
    }
  }, [reduceMotion])

  return (
    <div ref={rootRef}>
      <Tag
        className={cn(
          'font-display uppercase',
          size === 'section' ? 'text-display-section' : 'text-display-statement',
          className,
        )}
      >
        {lines.map((line) => {
          const words = line.split(' ')

          return (
            <span key={line} className="block">
              {words.map((word, index) => (
                <span
                  key={`${word}-${index}`}
                  data-scroll-lit-word
                  className={cn('inline-block', reduceMotion ? 'text-content' : 'text-content-dim')}
                >
                  {word}
                  {index < words.length - 1 ? '\u00a0' : null}
                </span>
              ))}
            </span>
          )
        })}
      </Tag>
    </div>
  )
}
