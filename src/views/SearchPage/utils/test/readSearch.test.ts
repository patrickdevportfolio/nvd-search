import { describe, expect, it } from 'vitest'
import { readSearch } from '../readSearch'

describe('When a visitor opens a shared search URL', () => {
  it('should restore search options and the page', () => {
    expect(readSearch('?q=Safari+browser&severity=HIGH&kev=1&exact=1&page=2')).toEqual({
      q: 'Safari browser',
      severity: 'HIGH',
      isExact: true,
      isKevOnly: true,
      page: 2,
    })
  })

  it('should use valid defaults when options are invalid', () => {
    expect(readSearch('?page=-1&severity=invalid')).toMatchObject({
      page: 1,
      severity: '',
    })
  })
})
