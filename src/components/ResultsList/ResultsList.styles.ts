import type { SxProps, Theme } from '@mui/material/styles'
import { spacings } from '../../theme/layout'

export const resultsListStyles = {
  list: {
    m: spacings.none,
    p: spacings.none,
    listStyle: 'none',
    touchAction: { xs: 'pan-y pinch-zoom', sm: 'auto' },
  },
  pagination: {
    width: { xs: '100%', sm: 'auto' },
    '& .MuiPagination-ul': {
      justifyContent: { xs: 'space-between', sm: 'flex-start' },
      flexWrap: { xs: 'nowrap', sm: 'wrap' },
    },
    '& button.MuiPaginationItem-root': {
      minWidth: { xs: 44, sm: 32 },
      minHeight: { xs: 44, sm: 32 },
      mx: { xs: spacings.none },
    },
    '& .MuiPaginationItem-icon': {
      fontSize: { xs: '1.5rem', sm: '1.25rem' },
    },
  },
} satisfies Record<string, SxProps<Theme>>
