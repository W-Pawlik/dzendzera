import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it } from 'vitest'

import { MobileMenu } from './mobile-menu'

describe('MobileMenu', () => {
  it('opens the navigation drawer from the hamburger button', async () => {
    const user = userEvent.setup()

    render(
      <MobileMenu
        openLabel="Open menu"
        closeLabel="Close menu"
        items={[{ href: '#performance', label: 'Performance' }]}
        cta={{ href: '#contact', label: 'Check availability' }}
      />,
    )

    const openButton = screen.getByRole('button', { name: 'Open menu' })
    expect(openButton).toHaveAttribute('aria-expanded', 'false')

    await user.click(openButton)

    expect(screen.getByRole('dialog', { name: 'Open menu' })).toBeInTheDocument()
    expect(openButton).toHaveAttribute('aria-expanded', 'true')
  })
})
