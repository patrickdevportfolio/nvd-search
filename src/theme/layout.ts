export const spacings = {
  none: '0px',
  xxs: '4px',
  xs: '6px',
  sm: '8px',
  smPlus: '10px',
  md: '12px',
  lg: '16px',
  xl: '20px',
  xxl: '24px',
  xxlPlus: '28px',
  section: '32px',
  sectionWide: '40px',
} as const

export const breakpoints = {
  /** Base layout for narrow screens. */
  xs: 0,
  /** The search form and card headers can use horizontal layouts. */
  sm: 600,
  /** Wider tablet layouts have room for larger page gutters. */
  md: 900,
  /** Desktop threshold for layouts that need more horizontal space. */
  lg: 1200,
  /** Wide desktop threshold for layouts that need extra room. */
  xl: 1536,
}

export const gutters = {
  xs: spacings.lg,
  sm: spacings.xxl,
  md: spacings.section,
}

export const contentWidth = 1080
