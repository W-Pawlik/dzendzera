'use client'

import { ZoomParallax } from '@/components/ui/zoom-parallax'
import type { PortfolioImage } from '@/data/portfolio'

type PerformanceStoryStackProps = {
  images: readonly PortfolioImage[]
  alts: readonly string[]
}

/** Maps photographer-owned portfolio data to the reusable zoom-parallax primitive. */
export function PerformanceStoryStack({ images, alts }: PerformanceStoryStackProps) {
  const zoomImages = images.slice(0, 7).map((image, index) => ({
    src: image.src,
    alt: alts[index] ?? '',
    focalPoint:
      'focalPoint' in image && typeof image.focalPoint === 'string' ? image.focalPoint : undefined,
  }))

  return <ZoomParallax images={zoomImages} />
}
