import type { RefObject } from 'react'

export type SearchScrollPosition = {
  locationKey: string
  top: number
}

export type SearchPageProps = {
  /** Keeps the last list position available while the detail route is mounted. */
  searchScrollRef?: RefObject<SearchScrollPosition | null>
}
