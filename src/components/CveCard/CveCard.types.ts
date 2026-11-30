import type { CveSummary } from '../../api/models.types'

export type CveCardProps = {
  record: CveSummary
  /** Search URL parameters to restore when returning from a CVE. */
  search: string
  onOpenDetail?: () => void
}
