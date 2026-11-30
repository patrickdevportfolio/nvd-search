import type { PaletteOptions } from '@mui/material/styles'

type SurfaceColors = {
  header: string
  hero: string
}

declare module '@mui/material/styles' {
  interface Palette {
    surfaces: SurfaceColors
  }

  interface PaletteOptions {
    surfaces?: SurfaceColors
  }
}

export const darkPalette = {
  mode: 'dark',
  primary: {
    main: '#6de0bd',
    contrastText: '#092b21',
  },
  background: {
    default: '#121917',
    paper: '#1b2521',
  },
  text: {
    primary: '#f0f7f3',
    secondary: '#b7c8c0',
  },
  surfaces: {
    header: '#101d19',
    hero: '#203d33',
  },
  divider: '#3d524a',
} satisfies PaletteOptions

export const lightPalette = {
  mode: 'light',
  primary: {
    main: '#086a53',
    contrastText: '#ffffff',
  },
  background: {
    default: '#f3f6f4',
    paper: '#ffffff',
  },
  text: {
    primary: '#172722',
    secondary: '#4e6058',
  },
  surfaces: {
    header: '#cde4da',
    hero: '#e0eee8',
  },
  divider: '#cad8d0',
} satisfies PaletteOptions

export const severityColors: Record<
  string,
  { background: string; foreground: string }
> = {
  CRITICAL: {
    background: '#ffdfde',
    foreground: '#8a2322',
  },
  HIGH: {
    background: '#ffe8d9',
    foreground: '#823b20',
  },
  MEDIUM: {
    background: '#fff1cb',
    foreground: '#614800',
  },
  LOW: {
    background: '#dff3ea',
    foreground: '#205a43',
  },
}
