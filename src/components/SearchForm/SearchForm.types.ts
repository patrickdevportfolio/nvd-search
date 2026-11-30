import type { FormEvent, RefObject } from 'react'
import type { SearchQuery } from '../../api/nvd.types'

export type SearchFormProps = {
  value: SearchQuery
  /** Gives the page access to the actual keyword field for scroll and focus. */
  inputRef?: RefObject<HTMLInputElement | null>
  onChange: (patch: Partial<SearchQuery>) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}
