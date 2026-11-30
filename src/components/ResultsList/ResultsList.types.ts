import type { CveSummary } from '../../api/models.types'

export type ResultsListProps = {
  records: CveSummary[]
  total: number
  page: number
  search: string
  onPageChange: (page: number) => void
}
