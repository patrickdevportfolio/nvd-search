import type { SearchQuery } from '../nvd.types'

export const pageSize = 10

export function buildSearchPath(query: SearchQuery) {
  const params = new URLSearchParams({
    keywordSearch: query.q,
    resultsPerPage: String(pageSize),
    startIndex: String((query.page - 1) * pageSize),
  })

  if (query.severity) {
    params.set('cvssV3Severity', query.severity)
  }

  const flags = [
    query.isExact && 'keywordExactMatch',
    query.isKevOnly && 'hasKev',
  ].filter(Boolean)

  return '?' + [params.toString(), ...flags].join('&')
}
