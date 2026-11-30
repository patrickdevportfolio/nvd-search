import { describe, expect, it } from 'vitest'
import { getRateLimitNotice } from '../getRateLimitNotice'

describe('When NVD rejects requests for exceeding its limit', () => {
  it('should explain how to recover from the limit', () => {
    expect(getRateLimitNotice({ status: 429, data: {} })).toEqual({
      title: 'Too many requests',
      message: 'NVD is limiting requests. Wait a little before trying again.',
    })
  })

  it('should recognize the limit when the error body is not JSON', () => {
    expect(
      getRateLimitNotice({
        status: 'PARSING_ERROR',
        originalStatus: 429,
        data: 'Too Many Requests',
        error: 'Invalid JSON',
      })?.title,
    ).toBe('Too many requests')
  })
})

describe('When the failure has another cause', () => {
  it('should leave the usual error message to the view', () => {
    expect(getRateLimitNotice({ status: 503, data: {} })).toBeUndefined()
    expect(getRateLimitNotice({ message: 'Unexpected error' })).toBeUndefined()
  })
})
