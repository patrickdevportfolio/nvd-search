import type { SearchQuery } from '../../../api/nvd.types'

export function writeSearch(query: SearchQuery) {
  const params = new URLSearchParams()
  const keyword = query.q.trim()

  if (keyword) {
    params.set('q', keyword)
  }

  if (query.severity) {
    params.set('severity', query.severity)
  }

  if (query.isKevOnly) {
    params.set('kev', '1')
  }

  if (query.isExact) {
    params.set('exact', '1')
  }

  if (query.page > 1) {
    params.set('page', String(query.page))
  }

  return params.toString()
}
