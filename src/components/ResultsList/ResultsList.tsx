import { fontWeights } from '../../theme/typography'
import { spacings } from '../../theme/layout'
import {
  Box,
  Pagination,
  Stack,
  Typography,
  useMediaQuery,
  useTheme,
} from '@mui/material'
import { pageSize } from '../../api/utils/buildSearchPath'
import CveCard from '../CveCard'
import { usePageSwipe } from './hooks/usePageSwipe'
import type { ResultsListProps } from './ResultsList.types'

export default function ResultsList({
  records,
  total,
  page,
  search,
  onOpenDetail,
  onPageChange,
}: ResultsListProps) {
  const pageCount = Math.ceil(total / pageSize)
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const swipe = usePageSwipe(page, pageCount, onPageChange)

  return (
    <Stack
      component="section"
      aria-labelledby="results-heading"
      spacing={spacings.lg}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={spacings.xxs}
        sx={{ justifyContent: 'space-between', alignItems: { sm: 'baseline' } }}
      >
        <Typography
          component="h2"
          id="results-heading"
          variant="h5"
          sx={{ fontWeight: fontWeights.heavy }}
        >
          Search results
        </Typography>
        <Typography
          role="status"
          variant="body2"
          color="text.secondary"
        >
          {total.toLocaleString('en-US')} {total === 1 ? 'result' : 'results'} · Page{' '}
          {page} of {pageCount}
        </Typography>
      </Stack>
      <Stack
        component="ul"
        spacing={spacings.md}
        {...(isMobile && pageCount > 1 ? swipe : {})}
        sx={{
          m: spacings.none,
          p: spacings.none,
          listStyle: 'none',
          touchAction: { xs: 'pan-y pinch-zoom', sm: 'auto' },
        }}
      >
        {records.map((record) => (
          <Box
            component="li"
            key={record.id}
          >
            <CveCard
              record={record}
              search={search}
              onOpenDetail={onOpenDetail}
            />
          </Box>
        ))}
      </Stack>
      {pageCount > 1 && (
        <Pagination
          aria-label="Results pages"
          count={pageCount}
          page={page}
          onChange={(_, selectedPage) => onPageChange(selectedPage)}
          siblingCount={0}
          boundaryCount={isMobile ? 0 : 1}
          color="primary"
          sx={{
            width: { xs: '100%', sm: 'auto' },
            '& .MuiPagination-ul': {
              justifyContent: { xs: 'space-between', sm: 'flex-start' },
              flexWrap: { xs: 'nowrap', sm: 'wrap' },
            },
            '& button.MuiPaginationItem-root': {
              minWidth: { xs: 44, sm: 32 },
              minHeight: { xs: 44, sm: 32 },
              mx: { xs: spacings.none },
            },
            '& .MuiPaginationItem-icon': {
              fontSize: { xs: '1.5rem', sm: '1.25rem' },
            },
          }}
        />
      )}
    </Stack>
  )
}
