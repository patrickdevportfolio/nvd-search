import { Box, Stack, Typography } from '@mui/material'
import { skipToken } from '@reduxjs/toolkit/query'
import type { FormEvent } from 'react'
import { useSearchQuery } from '../../api/nvdApi'
import { getRateLimitNotice } from '../../api/utils/getRateLimitNotice'
import LoadingPanel from '../../components/LoadingPanel'
import ResultsList from '../../components/ResultsList'
import SearchForm from '../../components/SearchForm'
import StatusPanel from '../../components/StatusPanel'
import { useSearchControls } from './hooks/useSearchControls'
import { searchPageStyles } from './SearchPage.styles'
import { writeSearch } from './utils/writeSearch'

export default function SearchPage() {
  const { active, value, search, change, submit, goToPage } = useSearchControls()
  const { currentData, error, isError, isFetching, refetch } = useSearchQuery(
    active.q ? active : skipToken,
  )

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    const isCurrentSearch = Boolean(
      active.q && writeSearch(value) === writeSearch(active),
    )

    submit(event)

    if (isCurrentSearch) {
      refetch()
    }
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
        onPageChange={goToPage}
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
            sx={{ mt: 1 }}
          >
            Search the National Vulnerability Database by software or keyword.
          </Typography>
        </Box>
      </Box>
      <Stack
        spacing={{ xs: 2.5, sm: 3.5 }}
        sx={searchPageStyles.searchContent}
      >
        <SearchForm
          value={value}
          onChange={change}
          onSubmit={handleSubmit}
        />
        {renderResults()}
      </Stack>
    </>
  )
}
