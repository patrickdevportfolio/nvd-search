import type { Score } from '../models.types'
import type { NvdCve } from '../nvd.types'

export function getScore(metrics: NvdCve['metrics']): Score | undefined {
  const candidates = [
    metrics?.cvssMetricV31,
    metrics?.cvssMetricV30,
    metrics?.cvssMetricV40,
    metrics?.cvssMetricV2,
  ].map((group) => group?.filter(({ cvssData }) => Number.isFinite(cvssData.baseScore)))

  const scored = candidates.find((group) => group?.length)
  const metric = scored?.find(({ type }) => type === 'Primary') ?? scored?.[0]

  if (!metric) {
    return undefined
  }

  return {
    version: metric.cvssData.version,
    value: metric.cvssData.baseScore,
    severity: metric.cvssData.baseSeverity ?? metric.baseSeverity,
    vector: metric.cvssData.vectorString,
  }
}
