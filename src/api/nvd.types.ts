export type Severity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL'

export type SearchQuery = {
  q: string
  severity: Severity | ''
  isExact: boolean
  isKevOnly: boolean
  page: number
}

export type Description = {
  lang: string
  value: string
}

type ScoreData = {
  version: string
  baseScore: number
  baseSeverity?: string
  vectorString?: string
}

export type CvssMetric = {
  type?: string
  baseSeverity?: string
  cvssData: ScoreData
}

type Metrics = {
  cvssMetricV31?: CvssMetric[]
  cvssMetricV30?: CvssMetric[]
  cvssMetricV40?: CvssMetric[]
  cvssMetricV2?: CvssMetric[]
}

export type CpeMatch = {
  vulnerable: boolean
  criteria: string
  versionStartIncluding?: string
  versionStartExcluding?: string
  versionEndIncluding?: string
  versionEndExcluding?: string
}

type ConfigurationNode = {
  cpeMatch: CpeMatch[]
}

type Configuration = {
  nodes: ConfigurationNode[]
}

type AffectedProduct = {
  vendor?: string
  product?: string
  versions?: unknown
}

type AffectedGroup = {
  affectedData?: AffectedProduct[]
}

type NvdReference = {
  url: string
  tags?: string[]
}

export type NvdCve = {
  id: string
  published: string
  lastModified: string
  descriptions?: Description[]
  metrics?: Metrics
  configurations?: Configuration[]
  affected?: AffectedGroup[]
  references?: NvdReference[]
  cisaExploitAdd?: string
}

export type NvdResponse = {
  totalResults: number
  vulnerabilities: {
    cve: NvdCve
  }[]
}
