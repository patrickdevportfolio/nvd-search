import type { SxProps, Theme } from '@mui/material/styles'
import { fontWeights } from '../../theme/typography'
import { spacings } from '../../theme/layout'

export const cveCardStyles = {
  link: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: spacings.xxs,
    fontWeight: fontWeights.bold,
    overflowWrap: 'anywhere',
    '&::after': {
      content: '""',
      display: { xs: 'block', sm: 'none' },
      position: 'absolute',
      inset: 0,
      borderRadius: 'inherit',
    },
  },
  description: {
    display: '-webkit-box',
    WebkitLineClamp: 3,
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    overflowWrap: 'anywhere',
  },
} satisfies Record<string, SxProps<Theme>>
