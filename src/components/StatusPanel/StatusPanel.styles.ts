import type { SxProps, Theme } from '@mui/material/styles'

export const statusPanelStyles = {
  icon: {
    display: 'grid',
    placeItems: 'center',
    width: 52,
    height: 52,
    borderRadius: 2,
    color: 'primary.main',
    bgcolor: 'action.hover',
  },
} satisfies Record<string, SxProps<Theme>>
