import { createTheme } from '@mui/material/styles'
import type { ThemeOptions } from '@mui/material/styles'
import { breakpoints } from './layout'
import { darkPalette, lightPalette } from './palettes'
import { fontWeights } from './typography'

const sharedOptions = {
  breakpoints: {
    values: breakpoints,
  },
  spacing: 8,
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: '"Segoe UI", system-ui, sans-serif',
    h1: {
      fontWeight: fontWeights.heavy,
      letterSpacing: '-0.04em',
      lineHeight: 1.12,
    },
    h2: {
      fontWeight: fontWeights.bold,
      letterSpacing: '-0.025em',
    },
    button: {
      textTransform: 'none',
      fontWeight: fontWeights.bold,
    },
  },
  components: {
    MuiButton: {
      defaultProps: {
        disableElevation: true,
      },
    },
    MuiCssBaseline: {
      styleOverrides: {
        html: {
          scrollbarGutter: 'stable',
        },
        ':focus-visible': {
          outline: '3px solid #20a685',
          outlineOffset: 3,
        },
        '@media (prefers-reduced-motion: reduce)': {
          '*, *::before, *::after': {
            animationDuration: '0.01ms !important',
            transitionDuration: '0.01ms !important',
          },
        },
      },
    },
  },
} satisfies ThemeOptions

export const darkTheme = createTheme({
  ...sharedOptions,
  palette: darkPalette,
})

export const lightTheme = createTheme({
  ...sharedOptions,
  palette: lightPalette,
})
