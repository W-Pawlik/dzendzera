import { act, render, screen, waitFor, within } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

const gsapState = vi.hoisted(() => {
  let onUpdate: ((trigger: { progress: number }) => void) | undefined

  const gsap = {
    context: vi.fn((callback: () => void) => {
      callback()
      return { revert: vi.fn() }
    }),
    timeline: vi.fn((options: { scrollTrigger: { onUpdate: typeof onUpdate } }) => {
      onUpdate = options.scrollTrigger.onUpdate
      return {}
    }),
  }

  return {
    loadGsap: vi.fn(() => Promise.resolve({ gsap })),
    emit(progress: number) {
      onUpdate?.({ progress })
    },
  }
})

vi.mock('@/lib/motion/gsap', () => ({ loadGsap: gsapState.loadGsap }))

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
  steps: ['Light and terrain', 'Following behaviour', 'The quiet moment'],
  image: { ...image, id: 'wildlife-image', category: 'wildlife' },
  alt: 'Wildlife image',
} as const

async function renderFields() {
  vi.spyOn(window, 'matchMedia').mockImplementation((query) => ({
    matches: query === '(min-width: 64rem)',
    media: query,
    onchange: null,
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    addListener: vi.fn(),
    removeListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))

  render(
    <FieldsMotion
      sectionLabel="TWO RHYTHMS"
      sectionLead="The same instinct. Two rhythms."
      performance={performance}
      wildlife={wildlife}
      performanceImage={image}
      wildlifeImage={wildlife.image}
    />,
  )

  await act(async () => {
    await Promise.resolve()
  })
}

describe('FieldsMotion', () => {
  it('maps native scroll progress to the reading states without wheel locking', async () => {
    await renderFields()

    expect(gsapState.loadGsap).toHaveBeenCalled()

    const desktopStage = within(screen.getByRole('group', { name: 'TWO RHYTHMS' }))
    expect(desktopStage.queryByText('First step')).not.toBeInTheDocument()
    expect(desktopStage.queryByText('Second step')).not.toBeInTheDocument()
    expect(desktopStage.queryByText('Third step')).not.toBeInTheDocument()

    act(() => gsapState.emit(0.3))
    expect(desktopStage.getByText('First step')).toBeInTheDocument()
    expect(desktopStage.getByText('Second step')).toBeInTheDocument()
    expect(desktopStage.getByText('Third step')).toBeInTheDocument()

    act(() => gsapState.emit(0.55))
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '2')

    // A fast scroll is allowed to move directly to the next field instead of being
    // bounced back to the section's entry position.
    act(() => gsapState.emit(0.78))
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '3')
    await waitFor(() => {
      expect(desktopStage.getByText('Light and terrain')).toBeInTheDocument()
      expect(desktopStage.getByText('Following behaviour')).toBeInTheDocument()
      expect(desktopStage.getByText('The quiet moment')).toBeInTheDocument()
    })

    act(() => gsapState.emit(1))
    expect(screen.getByRole('progressbar')).toHaveAttribute(
      'aria-valuenow',
      String(FIELDS_SEQUENCE.totalStates - 1),
    )
  })
})
