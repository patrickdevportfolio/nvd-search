import type { SxProps, Theme } from '@mui/material/styles'

import { spacings } from '../../theme/layout'
export const panel = {
  p: {
    xs: spacings.lg,
    sm: spacings.xxl,
  },
} as const

export const cveRecordStyles = {
  title: {
    typography: 'h1',
    fontSize: { xs: '2rem', sm: '3rem' },
    overflowWrap: 'anywhere',
  },
} satisfies Record<string, SxProps<Theme>>
