import type { CveDetail } from '../models.types'
import type { NvdCve } from '../nvd.types'
import { mapAffectedProducts } from './mapAffectedProducts'
import { mapSummary } from './mapSummary'

export function mapDetail(cve: NvdCve): CveDetail {
  const urls = (cve.references ?? [])
    .map(({ url }) => url)
    .filter((url) => /^https?:\/\//i.test(url))

  return {
    ...mapSummary(cve),
    lastModified: cve.lastModified,
    products: mapAffectedProducts(cve),
    references: [...new Set(urls)],
  }
}
