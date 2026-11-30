import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import AppHeader from '..'
import { MemoryRouter } from 'react-router-dom'

describe('When dark mode is enabled', () => {
  it('should offer an accessible home link and let the user switch modes', async () => {
    const onThemeChange = vi.fn()
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <AppHeader
          isDark
          onThemeChange={onThemeChange}
        />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: 'NVD Search home' })).toHaveAttribute(
      'href',
      '/',
    )
    const control = screen.getByRole('switch', { name: 'Dark mode' })
    expect(control).toBeChecked()
    await user.tab()
    await user.tab()
    await user.keyboard(' ')
    expect(onThemeChange).toHaveBeenCalledWith(false)
  })
})
