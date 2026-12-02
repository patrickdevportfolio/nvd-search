import type { SxProps, Theme } from '@mui/material/styles'
import { spacings } from '../../theme/layout'

export const scrollToTopStyles = {
  button: {
    position: 'fixed',
    bottom: `calc(${spacings.lg} + env(safe-area-inset-bottom))`,
    right: `calc(${spacings.lg} + env(safe-area-inset-right))`,
    zIndex: (theme) => theme.zIndex.fab,
    width: 44,
    height: 44,
    color: 'primary.main',
    bgcolor: 'background.paper',
    border: 1,
    borderColor: 'divider',
    boxShadow: 2,
    '&:hover': { bgcolor: 'background.paper' },
  },
} satisfies Record<string, SxProps<Theme>>
