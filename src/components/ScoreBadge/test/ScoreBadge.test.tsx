import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import ScoreBadge from '..'
describe('When a CVE has a severity score', () => {
  it('should show both the severity and score as text', () => {
    render(<ScoreBadge score={{ version: '3.1', value: 8.1, severity: 'HIGH' }} />)
    expect(screen.getByText('High')).toBeVisible()
    expect(screen.getByText('CVSS 3.1 · 8.1')).toBeVisible()
  })
})

describe('When no score was provided', () => {
  it('should explain that the CVE is not scored', () => {
    render(<ScoreBadge />)
    expect(screen.getByText('Not scored')).toBeVisible()
  })
})
