import type { SearchQuery } from '../../../api/nvd.types'

export function readSearch(search: string): SearchQuery {
  const params = new URLSearchParams(search)
  const severity = params.get('severity')
  const page = Number(params.get('page'))

  return {
    q: (params.get('q') ?? '').trim(),
    page:
      Number.isSafeInteger(page) &&
      page >= 1 &&
      page <= Math.floor(Number.MAX_SAFE_INTEGER / 10)
        ? page
        : 1,
    severity:
      severity === 'LOW' ||
      severity === 'MEDIUM' ||
      severity === 'HIGH' ||
      severity === 'CRITICAL'
        ? severity
        : '',
    isExact: params.get('exact') === '1',
    isKevOnly: params.get('kev') === '1',
  }
}
