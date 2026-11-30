import type { RefObject } from 'react'

export type ScrollToTopProps = {
  /** Field to observe and focus when the user returns to the top. */
  searchInput: RefObject<HTMLInputElement | null>
}
