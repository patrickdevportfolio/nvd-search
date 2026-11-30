import { createTheme } from '@mui/material/styles'
import { breakpoints } from './layout'

export const darkTheme = createTheme(makeOptions(true))
export const lightTheme = createTheme(makeOptions(false))

function makeOptions(isDark: boolean) {
  return {
    palette: {
      mode: isDark ? ('dark' as const) : ('light' as const),
      primary: {
        main: isDark ? '#6de0bd' : '#086a53',
        contrastText: isDark ? '#092b21' : '#ffffff',
      },
      background: {
        default: isDark ? '#121917' : '#f3f6f4',
        paper: isDark ? '#1b2521' : '#ffffff',
      },
      text: {
        primary: isDark ? '#f0f7f3' : '#172722',
        secondary: isDark ? '#b7c8c0' : '#4e6058',
      },
      divider: isDark ? '#3d524a' : '#cad8d0',
    },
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
        fontWeight: 720,
        letterSpacing: '-0.04em',
        lineHeight: 1.12,
      },
      h2: {
        fontWeight: 700,
        letterSpacing: '-0.025em',
      },
      button: {
        textTransform: 'none' as const,
        fontWeight: 700,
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
  }
}
