import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import type { ParallaxLayerImages } from '@/data/portfolio'

import { AfterNoise } from './after-noise'

vi.mock('@/components/ui/parallax-scrolling', () => ({
  ParallaxScrolling: ({
    layers,
    alt,
    statement,
  }: {
    layers: ParallaxLayerImages
    alt: string
    statement: readonly string[]
  }) => (
    <div>
      {layers.map((image) => (
        <span key={image.id}>{image.src}</span>
      ))}
      <span>{alt}</span>
      <p>{statement.join(' ')}</p>
    </div>
  ),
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

describe('AfterNoise', () => {
  it('passes only the supplied mountain photograph into the parallax', () => {
    render(
      <AfterNoise
        copy={{ statement: ['After movement comes silence.', 'The same instinct remains.'] }}
        layers={layers}
        alt="Mountain image"
      />,
    )

    expect(screen.getByText('/images/wildlfie_parallax_change.webp')).toBeInTheDocument()
    expect(screen.getByText('/images/transition-parallax-mountain.webp')).toBeInTheDocument()
    expect(screen.getByText('/images/transition-parallax-person.webp')).toBeInTheDocument()
    expect(screen.getByText('Mountain image')).toBeInTheDocument()
    expect(
      screen.getByText('After movement comes silence. The same instinct remains.'),
    ).toBeInTheDocument()
  })
})
