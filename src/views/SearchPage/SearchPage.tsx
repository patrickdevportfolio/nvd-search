import { spacings } from '../../theme/layout'
import { Box, Stack, Typography } from '@mui/material'
import { skipToken } from '@reduxjs/toolkit/query'
import type { FormEvent } from 'react'
import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import { useSearchQuery } from '../../api/nvdApi'
import { getRateLimitNotice } from '../../api/utils/getRateLimitNotice'
import LoadingPanel from '../../components/LoadingPanel'
import ResultsList from '../../components/ResultsList'
import ScrollToTop from '../../components/ScrollToTop'
import SearchForm from '../../components/SearchForm'
import StatusPanel from '../../components/StatusPanel'
import { useSearchControls } from './hooks/useSearchControls'
import { searchPageStyles } from './SearchPage.styles'
import type { SearchPageProps } from './SearchPage.types'
import { writeSearch } from './utils/writeSearch'

export default function SearchPage({ searchScrollRef }: SearchPageProps) {
  const { active, value, search, change, submit, goToPage } = useSearchControls()
  const { key, state } = useLocation()
  const searchInput = useRef<HTMLInputElement>(null)
  const results = useRef<HTMLDivElement>(null)
  const restoredKey = useRef<string>(null)
  const { currentData, error, isError, isFetching, refetch } = useSearchQuery(
    active.q ? active : skipToken,
  )

  useEffect(() => {
    const saved = searchScrollRef?.current
    if (
      !saved ||
      isFetching ||
      isError ||
      !currentData?.records.length ||
      restoredKey.current === key
    ) {
      return
    }

    const returnKey = state?.searchLocationKey ?? key
    if (returnKey === saved.locationKey) {
      window.scrollTo({ top: saved.top })
      restoredKey.current = key
    }
  }, [currentData, isError, isFetching, key, searchScrollRef, state])

  function rememberSearchScroll() {
    if (searchScrollRef) {
      searchScrollRef.current = { locationKey: key, top: window.scrollY }
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const isCurrentSearch = Boolean(
      active.q && writeSearch(value) === writeSearch(active),
    )

    submit(event)

    if (isCurrentSearch) {
      refetch()
    }
  }

  function handlePageChange(page: number) {
    if (page === active.page) {
      return
    }

    const top = results.current?.getBoundingClientRect().top
    if (top !== undefined && top < 0) {
      window.scrollTo({ top: window.scrollY + top })
    }

    goToPage(page)
  }

  function renderResults() {
    if (!active.q) {
      return (
        <StatusPanel
          kind="intro"
          title="Start with a search"
          message="Try a keyword such as Microsoft or a phrase from a vulnerability description."
        />
      )
    }

    if (isFetching || (!currentData && !isError)) {
      return <LoadingPanel kind="results" />
    }

    if (isError) {
      const notice = getRateLimitNotice(error) ?? {
        title: 'Search unavailable',
        message: 'We couldn’t load results from NVD. Try again in a moment.',
      }

      return (
        <StatusPanel
          kind="error"
          {...notice}
          onRetry={refetch}
        />
      )
    }

    if (!currentData?.total) {
      return (
        <StatusPanel
          kind="empty"
          title="No vulnerabilities found"
          message="Try a different keyword or broaden the filters."
        />
      )
    }

    if (!currentData.records.length) {
      return (
        <StatusPanel
          kind="empty"
          title="No results on this page"
          message="Return to the first page to see the available records."
          onRetry={() => goToPage(1)}
          retryLabel="Go to first page"
        />
      )
    }

    return (
      <ResultsList
        records={currentData.records}
        total={currentData.total}
        page={active.page}
        search={search}
        onOpenDetail={rememberSearchScroll}
        onPageChange={handlePageChange}
      />
    )
  }

  return (
    <>
      <Box sx={searchPageStyles.hero}>
        <Box sx={searchPageStyles.heroContent}>
          <Typography
            component="h1"
            sx={{ typography: 'h1', fontSize: { xs: '2.25rem', sm: '3.25rem' } }}
          >
            NVD Search
          </Typography>
          <Typography
            color="text.secondary"
            sx={{ mt: spacings.sm }}
          >
            Search the National Vulnerability Database by software or keyword.
          </Typography>
        </Box>
      </Box>
      <Stack
        spacing={{ xs: spacings.xl, sm: spacings.xxlPlus }}
        sx={searchPageStyles.searchContent}
      >
        <SearchForm
          value={value}
          inputRef={searchInput}
          onChange={change}
          onSubmit={handleSubmit}
        />
        <Box ref={results}>{renderResults()}</Box>
      </Stack>
      <ScrollToTop searchInput={searchInput} />
    </>
  )
}
