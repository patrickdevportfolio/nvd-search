import { Box, Pagination, Stack, Typography } from '@mui/material'
import { pageSize } from '../../api/utils/buildSearchPath'
import CveCard from '../CveCard'
import type { ResultsListProps } from './ResultsList.types'

export default function ResultsList({
  records,
  total,
  page,
  search,
  onPageChange,
}: ResultsListProps) {
  const pageCount = Math.ceil(total / pageSize)

  return (
    <Stack
      component="section"
      aria-labelledby="results-heading"
      spacing={2}
    >
      <Stack
        direction={{ xs: 'column', sm: 'row' }}
        spacing={0.5}
        sx={{ justifyContent: 'space-between', alignItems: { sm: 'baseline' } }}
      >
        <Typography
          component="h2"
          id="results-heading"
          variant="h5"
          sx={{ fontWeight: 720 }}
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
        spacing={1.5}
        sx={{ m: 0, p: 0, listStyle: 'none' }}
      >
        {records.map((record) => (
          <Box
            component="li"
            key={record.id}
          >
            <CveCard
              record={record}
              search={search}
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
          color="primary"
        />
      )}
    </Stack>
  )
}
