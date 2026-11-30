import type { CveSummary } from '../models.types'
import type { NvdCve } from '../nvd.types'
import { getDescription } from './getDescription'
import { getScore } from './getScore'

export function mapSummary(cve: NvdCve): CveSummary {
  return {
    id: cve.id,
    description: getDescription(cve.descriptions),
    published: cve.published,
    score: getScore(cve.metrics),
    isKnownExploited: Boolean(cve.cisaExploitAdd),
  }
}
