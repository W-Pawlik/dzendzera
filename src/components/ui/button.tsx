import type Link from 'next/link'
import type { ComponentPropsWithoutRef } from 'react'

import { LineIcon } from '@/components/ui/line-icon'
import { SmoothScrollLink } from '@/components/ui/smooth-scroll-link'
import { cn } from '@/lib/utils/cn'

export type ButtonVariant = 'primary' | 'secondary' | 'invert' | 'quiet'
export type ButtonSize = 'md' | 'lg'

/**
 * Solid, quiet, no effects: no glow, no gradient, no large shadow, no magnetic travel.
 * Only colour and a 1px lift animate — never width, height or padding, which would force
 * layout on every frame, and never a scale on the whole control, which reads cheap.
 */
const BASE_CLASS =
  'group inline-flex shrink-0 items-center justify-center gap-2 rounded-control text-button ' +
  'transition-[color,background-color,border-color,transform] duration-[var(--duration-fast)] ease-out-quart ' +
  'hover:-translate-y-px disabled:pointer-events-none disabled:opacity-40 disabled:hover:translate-y-0'

const VARIANT_CLASS: Record<ButtonVariant, string> = {
  primary: 'bg-content text-canvas hover:bg-content/90',
  /** Text plus a quiet underline, not a rounded outline control. */
  secondary: 'border-b border-content text-content hover:border-accent hover:text-accent',
  /** The same editorial treatment on the optional light section. */
  invert: 'border-b border-content-invert text-content-invert hover:border-accent',
  quiet: 'text-content-secondary hover:text-content',
}

/** Both sizes clear the 44px tap target required on mobile (.agents/08). */
const SIZE_CLASS: Record<ButtonSize, string> = {
  md: 'h-13 px-6',
  lg: 'h-14 px-7',
}

type StyleProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  /** Mobile CTAs run edge to edge; desktop ones do not. */
  fullWidth?: boolean
}

function buttonClass({ variant = 'primary', size = 'md', fullWidth }: StyleProps, extra?: string) {
  return cn(BASE_CLASS, VARIANT_CLASS[variant], SIZE_CLASS[size], fullWidth && 'w-full', extra)
}

type ButtonProps = StyleProps & ComponentPropsWithoutRef<'button'>

/** A real button: submits the form, opens the mobile menu. */
export function Button({
  variant,
  size,
  fullWidth,
  className,
  type = 'button',
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonClass({ variant, size, fullWidth }, className)}
      {...props}
    />
  )
}

type ButtonLinkProps = StyleProps & ComponentPropsWithoutRef<typeof Link>

/** Navigation that looks like a button. Anchors to a section, or leaves the site. */
export function ButtonLink({ variant, size, fullWidth, className, ...props }: ButtonLinkProps) {
  return (
    <SmoothScrollLink className={buttonClass({ variant, size, fullWidth }, className)} {...props} />
  )
}

/**
 * The small arrow that trails a CTA. Nudges 4px on the parent's hover — the button itself
 * stays put.
 */
export function CtaArrow({ direction = 'right' }: { direction?: 'up-right' | 'right' | 'down' }) {
  const iconName =
    direction === 'up-right'
      ? 'arrow-up-right'
      : direction === 'down'
        ? 'arrow-down'
        : 'arrow-right'

  return (
    <span
      aria-hidden="true"
      className={cn(
        'inline-flex transition-transform duration-[var(--duration-fast)] ease-out-quart',
        direction === 'down' ? 'group-hover:translate-y-1' : 'group-hover:translate-x-1',
      )}
    >
      <LineIcon name={iconName} />
    </span>
  )
}
