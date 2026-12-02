import type { SxProps, Theme } from '@mui/material/styles'
import { contentWidth, gutters, spacings } from '../theme/layout'

export const appStyles = {
  skipLink: {
    position: 'fixed',
    top: 12,
    left: 12,
    zIndex: 1500,
    p: spacings.md,
    color: 'text.primary',
    bgcolor: 'background.paper',
    transform: 'translateY(-200%)',
    '&:focus': { transform: 'none' },
  },
  notFound: {
    maxWidth: contentWidth,
    mx: 'auto',
    px: gutters,
    py: spacings.section,
  },
} satisfies Record<string, SxProps<Theme>>
