import { describe, expect, it } from 'vitest'
import { buildSearchPath } from '../buildSearchPath'

describe('When filters are selected on page two', () => {
  it('should send NVD the requested filters and zero based offset', () => {
    expect(
      buildSearchPath({
        q: 'Safari browser',
        severity: 'HIGH',
        page: 2,
        isExact: true,
        isKevOnly: true,
      }),
    ).toBe(
      '?keywordSearch=Safari+browser&resultsPerPage=10&startIndex=10&cvssV3Severity=HIGH&keywordExactMatch&hasKev',
    )
  })
})

describe('When there are no selected filters', () => {
  it('should request the first page without flags', () => {
    expect(
      buildSearchPath({
        q: 'Safari',
        severity: '',
        page: 1,
        isExact: false,
        isKevOnly: false,
      }),
    ).toBe('?keywordSearch=Safari&resultsPerPage=10&startIndex=0')
  })
})
