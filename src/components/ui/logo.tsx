import Image from 'next/image'
import type { ComponentPropsWithoutRef } from 'react'

import { LOGO_ASSETS } from '@/data/brand'
import { siteConfig } from '@/data/site'
import { cn } from '@/lib/utils/cn'

type LogoProps = {
  variant?: 'long' | 'icon'
  tone?: 'dark' | 'light'
  className?: string
} & Omit<ComponentPropsWithoutRef<'span'>, 'className'>

/** The supplied SVG logo, rendered without altering its proportions or artwork. */
export function Logo({ variant = 'long', tone = 'light', className, ...props }: LogoProps) {
  return (
    <span
      {...props}
      className={cn(
        'relative logo-link shrink-0',
        variant === 'long' ? 'logo-long-size' : 'logo-icon-size',
        className,
      )}
    >
      <Image
        src={LOGO_ASSETS[variant][tone]}
        alt={siteConfig.name}
        fill
        sizes={variant === 'long' ? '9rem' : '2.5rem'}
        className={cn(
          'logo-asset object-cover',
          tone === 'light' ? 'logo-asset-light' : 'logo-asset-dark',
        )}
      />
    </span>
  )
}
