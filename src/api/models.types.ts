export type Score = {
  version: string
  value: number
  severity?: string
  vector?: string
}

export type CveSummary = {
  id: string
  description: string
  published: string
  score?: Score
  isKnownExploited: boolean
}

export type AffectedItem = {
  name: string
  versions: string
}

export type CveDetail = CveSummary & {
  lastModified: string
  products: AffectedItem[]
  references: string[]
}

export type SearchResults = {
  total: number
  records: CveSummary[]
}
