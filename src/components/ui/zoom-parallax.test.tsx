import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ZoomParallax, type ZoomParallaxImage } from './zoom-parallax'

const images: readonly ZoomParallaxImage[] = Array.from({ length: 8 }, (_, index) => ({
  src: `/images/frame-${index + 1}.jpg`,
  alt: `Frame ${index + 1}`,
}))

describe('ZoomParallax', () => {
  it('keeps the desktop choreography capped at seven images', () => {
    render(<ZoomParallax images={images} />)

    expect(screen.queryByAltText('Frame 8')).not.toBeInTheDocument()
    expect(screen.getAllByAltText('Frame 7')).toHaveLength(1)
  })
})
