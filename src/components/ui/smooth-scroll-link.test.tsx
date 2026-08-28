import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'

import { SmoothScrollLink } from './smooth-scroll-link'

describe('SmoothScrollLink', () => {
  afterEach(() => {
    window.history.replaceState(null, '', '/')
  })

  it('smoothly scrolls to a same-page target and preserves the fragment', async () => {
    const target = document.createElement('section')
    target.id = 'contact'
    target.scrollIntoView = vi.fn()
    document.body.append(target)

    render(<SmoothScrollLink href="#contact">Check availability</SmoothScrollLink>)

    await userEvent.click(screen.getByRole('link', { name: 'Check availability' }))

    expect(target.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' })
    expect(window.location.hash).toBe('#contact')
  })
})
