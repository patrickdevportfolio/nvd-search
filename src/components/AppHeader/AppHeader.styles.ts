import type { SxProps, Theme } from '@mui/material/styles'
import { contentWidth, gutters, spacings } from '../../theme/layout'

export const appHeaderStyles = {
  header: {
    bgcolor: 'surfaces.header',
    borderBottom: 1,
    borderColor: 'divider',
  },
  content: {
    maxWidth: contentWidth,
    mx: 'auto',
    px: gutters,
    py: spacings.md,
    justifyContent: 'space-between',
    alignItems: 'center',
  },
} satisfies Record<string, SxProps<Theme>>
