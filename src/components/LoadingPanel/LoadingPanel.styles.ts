import type { SxProps, Theme } from '@mui/material/styles'

export const loadingPanelStyles = {
  screenReaderLabel: {
    position: 'absolute',
    width: '1px',
    height: '1px',
    overflow: 'hidden',
    clipPath: 'inset(50%)',
    whiteSpace: 'nowrap',
  },
} satisfies Record<string, SxProps<Theme>>
