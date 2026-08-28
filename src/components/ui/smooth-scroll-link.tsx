'use client'

import Link from 'next/link'
import type { ComponentProps, MouseEvent } from 'react'

type SmoothScrollLinkProps = ComponentProps<typeof Link>

/** Keeps normal link behaviour while smoothing same-page anchor activation. */
export function SmoothScrollLink({ href, onClick, ...props }: SmoothScrollLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event)

    if (
      event.defaultPrevented ||
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      typeof href !== 'string'
    ) {
      return
    }

    const target = new URL(href, window.location.href)
    if (target.origin !== window.location.origin || target.pathname !== window.location.pathname) {
      return
    }

    const targetId = target.hash ? decodeURIComponent(target.hash.slice(1)) : null
    const element = targetId ? document.getElementById(targetId) : null
    if (targetId && !element) return

    event.preventDefault()
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const behavior = reduceMotion ? 'auto' : 'smooth'

    if (element) {
      element.scrollIntoView({ behavior, block: 'start' })
      window.history.pushState(null, '', `${target.pathname}${target.search}${target.hash}`)
    } else {
      window.scrollTo({ top: 0, behavior })
      window.history.pushState(null, '', `${target.pathname}${target.search}`)
    }
  }

  return <Link href={href} onClick={handleClick} {...props} />
}
