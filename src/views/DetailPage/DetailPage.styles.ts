import type { SxProps, Theme } from '@mui/material/styles'
import { contentWidth, gutters, spacings } from '../../theme/layout'

export const detailPageStyles = {
  layout: {
    maxWidth: contentWidth,
    mx: 'auto',
    px: gutters,
    py: { xs: spacings.xxl, sm: spacings.sectionWide },
  },
} satisfies Record<string, SxProps<Theme>>
