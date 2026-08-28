import { act, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import type { PortfolioImage } from '@/data/portfolio'
import { FIELDS_SEQUENCE } from '@/lib/motion/tokens'

import { FieldsMotion } from './fields-motion'

const image: PortfolioImage = {
  id: 'test-image',
  src: '/images/test.jpg',
  width: 100,
  height: 100,
  category: 'sport',
  altKey: 'heroSportAlt',
}

const performance = {
  name: 'PERFORMANCE',
  descriptor: 'SPORT',
  body: 'Performance body',
  cta: 'See performance',
  steps: ['First step', 'Second step', 'Third step'],
  image,
  target: 'performance',
  alt: 'Performance image',
} as const

const wildlife = {
  ...performance,
  name: 'WILDLIFE',
  descriptor: 'WILDLIFE',
  image: { ...image, id: 'wildlife-image', category: 'wildlife' },
  alt: 'Wildlife image',
} as const

function renderFields() {
  return render(
    <FieldsMotion
      sectionLabel="TWO RHYTHMS"
      sectionLead="The same instinct. Two rhythms."
      performance={performance}
      wildlife={wildlife}
      performanceImage={image}
      wildlifeImage={wildlife.image}
    />,
  )
}

describe('FieldsMotion', () => {
  it('captures a wheel gesture from the viewport while the stage is pinned', () => {
    renderFields()
    const stage = screen.getByRole('group', { name: 'TWO RHYTHMS' })

    vi.spyOn(stage, 'getBoundingClientRect').mockReturnValue({
      top: 100,
      right: 1024,
      bottom: window.innerHeight,
      left: 0,
      width: 1024,
      height: window.innerHeight - 100,
      x: 0,
      y: 100,
      toJSON: () => ({}),
    })

    const wheel = new WheelEvent('wheel', { cancelable: true, deltaY: 100 })
    act(() => window.dispatchEvent(wheel))

    expect(wheel.defaultPrevented).toBe(true)
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '1')
  })

  it('releases the native wheel after the final reading beat', () => {
    vi.useFakeTimers()
    try {
      renderFields()
      const stage = screen.getByRole('group', { name: 'TWO RHYTHMS' })
      vi.spyOn(stage, 'getBoundingClientRect').mockReturnValue({
        top: 100,
        right: 1024,
        bottom: window.innerHeight,
        left: 0,
        width: 1024,
        height: window.innerHeight - 100,
        x: 0,
        y: 100,
        toJSON: () => ({}),
      })

      for (let step = 0; step < FIELDS_SEQUENCE.totalSteps; step += 1) {
        const wheel = new WheelEvent('wheel', { cancelable: true, deltaY: 100 })
        act(() => window.dispatchEvent(wheel))
        expect(wheel.defaultPrevented).toBe(true)
        act(() => vi.advanceTimersByTime(FIELDS_SEQUENCE.gestureLockMs))
      }

      const exitWheel = new WheelEvent('wheel', { cancelable: true, deltaY: 100 })
      act(() => window.dispatchEvent(exitWheel))

      expect(exitWheel.defaultPrevented).toBe(false)
      expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '6')
    } finally {
      vi.useRealTimers()
    }
  })
})
