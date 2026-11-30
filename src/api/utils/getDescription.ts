import type { Description } from '../nvd.types'

export function getDescription(descriptions: Description[] = []) {
  const available = descriptions.filter(({ value }) => value.trim())
  const preferred = available.find(({ lang }) => lang === 'en') ?? available[0]

  return preferred?.value.trim() ?? 'No description available.'
}
