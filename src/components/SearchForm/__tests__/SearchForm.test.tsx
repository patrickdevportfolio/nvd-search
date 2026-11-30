import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import SearchForm from '..'
describe('When the user enters a query', () => {
  it('should expose named filters and allow immediate submission', async () => {
    const onSubmit = vi.fn((event: import('react').FormEvent<HTMLFormElement>) =>
      event.preventDefault(),
    )
    const onChange = vi.fn()
    const user = userEvent.setup()
    render(
      <SearchForm
        value={{ q: '', severity: '', isKevOnly: false, isExact: false, page: 1 }}
        onChange={onChange}
        onSubmit={onSubmit}
      />,
    )
    const field = screen.getByRole('searchbox', { name: 'Keyword' })
    await user.type(field, 'S{Enter}')
    expect(onChange).toHaveBeenCalledWith({ q: 'S' })
    expect(onSubmit).toHaveBeenCalled()
    expect(
      screen.getByRole('checkbox', { name: 'Exact phrase' }),
    ).toHaveAccessibleDescription(/multiple words/i)
    expect(screen.getByRole('combobox', { name: 'CVSS v3 severity' })).toBeVisible()
  })

  it('should explain each filter when the user hovers over it', async () => {
    const user = userEvent.setup()

    render(
      <SearchForm
        value={{ q: '', severity: '', isKevOnly: false, isExact: false, page: 1 }}
        onChange={vi.fn()}
        onSubmit={vi.fn((event) => event.preventDefault())}
      />,
    )

    await user.hover(screen.getByRole('checkbox', { name: 'Known exploited only' }))
    expect(await screen.findByRole('tooltip')).toHaveTextContent(
      /Known Exploited Vulnerabilities/i,
    )

    await user.unhover(screen.getByRole('checkbox', { name: 'Known exploited only' }))
    await user.hover(screen.getByRole('checkbox', { name: 'Exact phrase' }))
    expect(await screen.findByRole('tooltip')).toHaveTextContent(/multiple words/i)

    await user.unhover(screen.getByRole('checkbox', { name: 'Exact phrase' }))
    await user.hover(screen.getByRole('combobox', { name: 'CVSS v3 severity' }))
    expect(await screen.findByRole('tooltip')).toHaveTextContent(/CVSS v3/i)
  })
})
