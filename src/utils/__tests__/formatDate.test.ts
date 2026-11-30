import { describe, expect, it } from 'vitest'
import { formatDate } from '../formatDate'

describe('When a publication date is present', () => {
  it('should show the same calendar date across time zones', () => {
    expect(formatDate('2025-01-02T00:00:00')).toBe('Jan 2, 2025')
  })
})

describe('When the date is invalid', () => {
  it('should report that the date is unknown', () => {
    expect(formatDate('')).toBe('Unknown date')
  })
})
