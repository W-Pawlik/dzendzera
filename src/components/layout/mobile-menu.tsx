'use client'

import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { LineIcon } from '@/components/ui/line-icon'
import { Overlay } from '@/components/ui/overlay'
import { SmoothScrollLink } from '@/components/ui/smooth-scroll-link'

type MobileMenuProps = {
  /** Copy comes in as props: a client component cannot call getDictionary(). */
  openLabel: string
  closeLabel: string
  items: ReadonlyArray<{ href: string; label: string }>
  cta: { href: string; label: string }
}

/**
 * The navbar's only client island. The bar itself, its links and the CTA stay on the
 * server — this exists because a menu has open/closed state, and nothing else does
 * (.agents/03-architecture.md).
 *
 * Escape, the focus trap and the scroll lock come from `Overlay`, so they are not
 * reimplemented here.
 */
export function MobileMenu({ openLabel, closeLabel, items, cta }: MobileMenuProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        variant="quiet"
        aria-label={openLabel}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="h-12 w-12 p-0 lg:hidden"
      >
        <LineIcon name="menu" className="size-5" />
      </Button>

      <Overlay open={open} onClose={() => setOpen(false)} label={openLabel}>
        <div className="flex h-full flex-col">
          <Button variant="quiet" onClick={() => setOpen(false)} className="self-end">
            {closeLabel}
          </Button>

          <nav aria-label={openLabel} className="mt-8">
            <ul className="flex flex-col gap-4">
              {items.map((item) => (
                <li key={item.href}>
                  <SmoothScrollLink
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="font-display text-display-card text-content"
                  >
                    {item.label}
                  </SmoothScrollLink>
                </li>
              ))}
            </ul>
          </nav>
          <SmoothScrollLink
            href={cta.href}
            onClick={() => setOpen(false)}
            className="mt-auto border-b border-content pb-3 font-display text-display-card text-content"
          >
            {cta.label}
          </SmoothScrollLink>
        </div>
      </Overlay>
    </>
  )
}
