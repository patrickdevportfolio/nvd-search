import { describe, expect, it } from 'vitest'
import { writeSearch } from '../writeSearch'

describe('When a user shares a search with default options', () => {
  it('should keep only the keyword in the URL', () => {
    expect(
      writeSearch({
        q: ' Safari ',
        severity: '',
        isExact: false,
        isKevOnly: false,
        page: 1,
      }),
    ).toBe('q=Safari')
  })
})
