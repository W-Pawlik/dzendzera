'use client'

import { useState } from 'react'

import { Button } from '@/components/ui/button'
import { LanguageSwitcher } from '@/components/layout/language-switcher'
import { LineIcon } from '@/components/ui/line-icon'
import { Overlay } from '@/components/ui/overlay'
import { SmoothScrollLink } from '@/components/ui/smooth-scroll-link'
import { cn } from '@/lib/utils/cn'

type MobileMenuProps = {
  /** Copy comes in as props: a client component cannot call getDictionary(). */
  openLabel: string
  closeLabel: string
  items: ReadonlyArray<{ href: string; label: string }>
  cta: { href: string; label: string }
  languageLabel?: string
}

/**
 * The navbar's only client island. The bar itself, its links and the CTA stay on the
 * server — this exists because a menu has open/closed state, and nothing else does
 * (.agents/03-architecture.md).
 *
 * Escape, the focus trap and the scroll lock come from `Overlay`, so they are not
 * reimplemented here.
 */
export function MobileMenu({ openLabel, closeLabel, items, cta, languageLabel }: MobileMenuProps) {
  const [open, setOpen] = useState(false)

  return (
    <>
      <Button
        variant="quiet"
        aria-label={openLabel}
        aria-expanded={open}
        onClick={() => setOpen(true)}
        className="size-11 border border-line p-0 text-content lg:hidden"
      >
        <span className="sr-only">{openLabel}</span>
        <span aria-hidden="true" className="flex flex-col gap-1.5">
          <span className="h-px w-5 bg-current" />
          <span className="h-px w-5 bg-current" />
        </span>
      </Button>

      <Overlay
        open={open}
        onClose={() => setOpen(false)}
        label={openLabel}
        className="bg-canvas p-gutter lg:hidden"
      >
        <div className="flex h-full flex-col">
          <Button
            variant="quiet"
            aria-label={closeLabel}
            onClick={() => setOpen(false)}
            className="self-end border border-line p-0 text-content"
          >
            <LineIcon name="close" className="size-5" />
          </Button>

          <nav aria-label={openLabel} className="mt-10">
            <ul className="flex flex-col gap-2">
              {items.map((item, index) => (
                <li key={item.href} className="border-b border-line py-4">
                  <SmoothScrollLink
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-baseline gap-4 font-display text-display-card text-content uppercase"
                  >
                    <span className="font-mono text-meta text-accent">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    {item.label}
                  </SmoothScrollLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-auto flex flex-col gap-6">
            {languageLabel ? <LanguageSwitcher label={languageLabel} /> : null}
            <SmoothScrollLink
              href={cta.href}
              onClick={() => setOpen(false)}
              className={cn(
                'flex h-14 w-full items-center justify-center gap-3 bg-accent px-6 text-button text-accent-contrast',
                'transition-colors duration-[var(--duration-fast)] hover:bg-accent-hover',
              )}
            >
              {cta.label}
              <LineIcon name="arrow-up-right" />
            </SmoothScrollLink>
          </div>
        </div>
      </Overlay>
    </>
  )
}
