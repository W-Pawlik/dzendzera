import Image from 'next/image'

import type { PortfolioImage } from '@/data/portfolio'
import { blurProps } from '@/lib/images/blur'
import { cn } from '@/lib/utils/cn'

type ImageFrameProps = {
  image: PortfolioImage
  alt: string
  className?: string
  imageClassName?: string
  priority?: boolean
  sizes?: string
}

/** A reserved, art-directed image box. The same primitive works for owned work and placeholders. */
export function ImageFrame({
  image,
  alt,
  className,
  imageClassName,
  priority = false,
  sizes = '100vw',
}: ImageFrameProps) {
  return (
    <div className={cn('relative overflow-hidden bg-surface', className)}>
      <Image
        src={image.src}
        alt={alt}
        fill
        priority={priority}
        sizes={sizes}
        className={cn(
          'object-cover transition-transform duration-[var(--duration-hero)] ease-out-quint',
          imageClassName,
        )}
        style={{ objectPosition: image.focalPoint ?? 'center' }}
        {...blurProps(image.src)}
      />
    </div>
  )
}
