import { fontWeights } from '../../theme/typography'
import { spacings } from '../../theme/layout'
import CloudOff from '@mui/icons-material/CloudOff'
import ManageSearch from '@mui/icons-material/ManageSearch'
import SearchOff from '@mui/icons-material/SearchOff'
import { Box, Button, Paper, Stack, Typography } from '@mui/material'
import type { StatusPanelProps } from './StatusPanel.types'

const icons = {
  intro: ManageSearch,
  empty: SearchOff,
  error: CloudOff,
}

export default function StatusPanel({
  kind,
  title,
  message,
  onRetry,
  retryLabel = 'Try again',
}: StatusPanelProps) {
  const Icon = icons[kind]
  const role = kind === 'error' ? 'alert' : 'status'

  return (
    <Paper
      variant="outlined"
      sx={{ px: spacings.lg, py: { xs: spacings.section, sm: spacings.sectionWide } }}
    >
      <Stack
        spacing={spacings.md}
        sx={{ alignItems: 'center', textAlign: 'center' }}
      >
        <Box
          sx={{
            display: 'grid',
            placeItems: 'center',
            width: 52,
            height: 52,
            borderRadius: 2,
            color: 'primary.main',
            bgcolor: 'action.hover',
          }}
        >
          <Icon aria-hidden="true" />
        </Box>
        <Box role={role}>
          <Typography
            component="h2"
            variant="h6"
            sx={{ fontWeight: fontWeights.bold }}
          >
            {title}
          </Typography>
          <Typography color="text.secondary">{message}</Typography>
        </Box>
        {onRetry && (
          <Button
            variant="contained"
            onClick={onRetry}
          >
            {retryLabel}
          </Button>
        )}
      </Stack>
    </Paper>
  )
}
