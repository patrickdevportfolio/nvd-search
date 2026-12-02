import type { SxProps, Theme } from '@mui/material/styles'
import { spacings } from '../../theme/layout'

export const searchFormStyles = {
  filters: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: spacings.sm,
    alignItems: 'center',
    mt: spacings.lg,
  },
} satisfies Record<string, SxProps<Theme>>
