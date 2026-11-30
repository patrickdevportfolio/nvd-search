import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import StatusPanel from '..'
describe('When an error can be retried', () => {
  it('should announce the error and offer a retry button', async () => {
    const onRetry = vi.fn()
    const user = userEvent.setup()
    render(
      <StatusPanel
        kind="error"
        title="Search unavailable"
        message="Try in a moment."
        onRetry={onRetry}
      />,
    )
    expect(screen.getByRole('alert')).toHaveTextContent('Search unavailable')
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(onRetry).toHaveBeenCalled()
  })
})
