import type { SerializedError } from '@reduxjs/toolkit'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'

export function getRateLimitNotice(
  error: FetchBaseQueryError | SerializedError | undefined,
) {
  if (!error || !('status' in error)) {
    return undefined
  }

  const status = error.status === 'PARSING_ERROR' ? error.originalStatus : error.status

  if (status !== 429) {
    return undefined
  }

  return {
    title: 'Too many requests',
    message: 'NVD is limiting requests. Wait a little before trying again.',
  }
}
