import type { FormEvent } from 'react'
import type { SearchQuery } from '../../api/nvd.types'

export type SearchFormProps = {
  value: SearchQuery
  onChange: (patch: Partial<SearchQuery>) => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}
