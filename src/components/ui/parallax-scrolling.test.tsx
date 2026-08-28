import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import type { ParallaxLayerImages } from '@/data/portfolio'

import { ParallaxScrolling } from './parallax-scrolling'

vi.mock('@/lib/motion/gsap', () => ({
  loadGsap: vi.fn(() => new Promise(() => undefined)),
}))

const layers = [
  {
    id: 'test-background',
    src: '/images/wildlfie_parallax_change.webp',
    width: 2000,
    height: 1906,
    category: 'wildlife',
    altKey: 'wildlifeParallaxAlt',
  },
  {
    id: 'test-mountain',
    src: '/images/transition-parallax-mountain.webp',
    width: 2000,
    height: 1906,
    category: 'wildlife',
    altKey: 'wildlifeParallaxAlt',
  },
  {
    id: 'test-person',
    src: '/images/transition-parallax-person.webp',
    width: 2000,
    height: 1906,
    category: 'wildlife',
    altKey: 'wildlifeParallaxAlt',
  },
] as const satisfies ParallaxLayerImages

describe('ParallaxScrolling', () => {
  it('uses one accessible mountain image while duplicate depth layers stay decorative', () => {
    render(
      <ParallaxScrolling
        layers={layers}
        alt="Mountain beneath the night sky"
        statement={['After movement comes silence.', 'The same instinct remains.']}
      />,
    )

    expect(screen.getAllByAltText('Mountain beneath the night sky')).toHaveLength(2)
    expect(screen.getAllByAltText('')).toHaveLength(4)
    expect(screen.getAllByText('After movement comes silence.')).toHaveLength(2)
    expect(screen.getAllByText('The same instinct remains.')).toHaveLength(2)
  })
})
