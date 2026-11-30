import type { CveSummary } from '../../api/models.types'

export type ResultsListProps = {
  records: CveSummary[]
  /** Total matches across all pages, as reported by NVD. */
  total: number
  /** Current page, starting at 1. */
  page: number
  /** Search URL parameters to restore when returning from a CVE. */
  search: string
  /** Called before leaving the list for a result in the current tab. */
  onOpenDetail?: () => void
  onPageChange: (page: number) => void
}
