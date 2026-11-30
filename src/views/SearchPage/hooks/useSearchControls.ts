import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { useLocation, useSearchParams } from 'react-router-dom'
import type { SearchQuery } from '../../../api/nvd.types'
import { readSearch } from '../utils/readSearch'
import { writeSearch } from '../utils/writeSearch'

type SearchDraft = {
  key: string
  value: SearchQuery
}

export function useSearchControls() {
  const { key, search } = useLocation()
  const [, setSearchParams] = useSearchParams()
  const active = readSearch(search)
  const [draft, setDraft] = useState<SearchDraft>()
  const value = draft?.key === key ? draft.value : active
  const draftParams = writeSearch(value)
  const activeParams = writeSearch(active)
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined)
  const isReadyToSearch = Boolean(value.q.trim() || active.q)

  useEffect(() => {
    if (!isReadyToSearch || draftParams === activeParams) {
      return
    }

    timer.current = setTimeout(() => {
      setSearchParams(draftParams, { replace: true })
    }, 350)

    return () => clearTimeout(timer.current)
  }, [activeParams, draftParams, isReadyToSearch, setSearchParams])

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    clearTimeout(timer.current)

    if (isReadyToSearch && draftParams !== activeParams) {
      setSearchParams(draftParams)
    }
  }

  function change(patch: Partial<SearchQuery>) {
    setDraft((current) => ({
      key,
      value: {
        ...(current?.key === key ? current.value : active),
        ...patch,
        page: 1,
      },
    }))
  }

  function goToPage(page: number) {
    clearTimeout(timer.current)
    setSearchParams(
      writeSearch({
        ...active,
        page,
      }),
    )
  }

  return {
    active,
    value,
    search,
    change,
    submit,
    goToPage,
  }
}
