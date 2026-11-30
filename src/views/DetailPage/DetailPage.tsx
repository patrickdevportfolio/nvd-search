import ArrowBack from '@mui/icons-material/ArrowBack'
import { Button, Stack } from '@mui/material'
import { skipToken } from '@reduxjs/toolkit/query'
import { Link, useLocation, useParams } from 'react-router-dom'
import { useDetailQuery } from '../../api/nvdApi'
import { getRateLimitNotice } from '../../api/utils/getRateLimitNotice'
import CveRecord from '../../components/CveRecord'
import LoadingPanel from '../../components/LoadingPanel'
import StatusPanel from '../../components/StatusPanel'
import { contentWidth, gutters, spacings } from '../../theme/layout'

export default function DetailPage() {
  const { cveId = '' } = useParams()
  const { state } = useLocation()
  const id = cveId.toUpperCase()
  const isValid = /^CVE-\d{4}-\d{4,}$/.test(id)
  const { currentData, error, isError, isFetching, refetch } = useDetailQuery(
    isValid ? id : skipToken,
  )
  const search =
    typeof state?.search === 'string' && state.search.startsWith('?')
      ? state.search
      : ''

  function renderDetail() {
    if (isFetching) {
      return <LoadingPanel kind="details" />
    }

    if (isError) {
      const notice = getRateLimitNotice(error) ?? {
        title: 'Details unavailable',
        message: 'We couldn’t load this CVE from NVD. Try again in a moment.',
      }

      return (
        <StatusPanel
          kind="error"
          {...notice}
          onRetry={refetch}
        />
      )
    }

    if (!currentData) {
      return (
        <StatusPanel
          kind="empty"
          title="CVE not found"
          message="Check the CVE ID or go back to try a keyword search."
        />
      )
    }

    return <CveRecord record={currentData} />
  }

  return (
    <Stack
      spacing={spacings.lg}
      sx={{
        maxWidth: contentWidth,
        mx: 'auto',
        px: gutters,
        py: { xs: spacings.xxl, sm: spacings.sectionWide },
      }}
    >
      <Button
        component={Link}
        to={{ pathname: '/', search }}
        state={{ searchLocationKey: state?.searchLocationKey }}
        startIcon={<ArrowBack />}
        sx={{ alignSelf: 'flex-start' }}
      >
        Back to search
      </Button>
      {renderDetail()}
    </Stack>
  )
}
