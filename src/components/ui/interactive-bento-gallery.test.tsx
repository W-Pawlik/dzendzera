import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import type { BentoGalleryItem } from './interactive-bento-gallery'
import { InteractiveBentoGallery } from './interactive-bento-gallery'

const image = {
  id: 'wildlife-test',
  src: '/images/actual-wildlife-05.jpg',
  width: 1170,
  height: 1560,
  category: 'wildlife',
  altKey: 'wildlifeDetailAlt',
} as const

const items: BentoGalleryItem[] = [
  {
    id: image.id,
    image,
    alt: 'Wild animal captured in a close frame',
    label: 'DETAIL',
  },
]

describe('InteractiveBentoGallery', () => {
  it('opens a frame in the named lightbox and restores focus after Escape', async () => {
    const user = userEvent.setup()

    render(
      <InteractiveBentoGallery
        items={items}
        dialogLabel="WILDLIFE"
        openLabel="Open frame"
        closeLabel="Close frame"
      />,
    )

    const opener = screen.getByRole('button', { name: 'Open frame: DETAIL' })
    await user.click(opener)

    expect(screen.getByRole('dialog', { name: 'WILDLIFE' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Close frame' })).toHaveFocus()
    expect(document.body.style.overflowY).toBe('hidden')
    expect(document.documentElement.style.overflowY).toBe('hidden')

    await user.keyboard('{Escape}')

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(opener).toHaveFocus()
    expect(document.body.style.overflowY).toBe('')
    expect(document.documentElement.style.overflowY).toBe('')
  })
})
