import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import LoadingPanel from '..'
describe('When details are loading', () => {
  it('should announce the loading state', () => {
    render(<LoadingPanel kind="details" />)
    expect(screen.getByRole('status', { name: 'Loading details' })).toBeVisible()
  })
})
