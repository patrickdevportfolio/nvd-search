import { spacings } from '../../theme/layout'
import { Box, Paper, Skeleton, Stack } from '@mui/material'
import type { LoadingPanelProps } from './LoadingPanel.types'

export default function LoadingPanel({ kind }: LoadingPanelProps) {
  const isDetail = kind === 'details'
  const label = isDetail ? 'Loading details' : 'Loading results'

  return (
    <Box
      role="status"
      aria-label={label}
    >
      <Box
        component="span"
        sx={{
          position: 'absolute',
          width: '1px',
          height: '1px',
          overflow: 'hidden',
          clipPath: 'inset(50%)',
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </Box>
      <Stack
        aria-hidden="true"
        spacing={spacings.md}
      >
        {[0, 1, 2].map((index) => (
          <Paper
            key={index}
            variant="outlined"
            sx={{ p: spacings.xl }}
          >
            <Skeleton
              width={isDetail ? '40%' : '24%'}
              height={isDetail && index === 0 ? 48 : 30}
            />
            <Skeleton width="92%" />
            <Skeleton width="58%" />
          </Paper>
        ))}
      </Stack>
    </Box>
  )
}
