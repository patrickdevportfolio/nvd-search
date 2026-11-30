import { contentWidth, gutters, spacings } from '../../theme/layout'

const cardOverlap = spacings.xl

const content = {
  maxWidth: contentWidth,
  mx: 'auto',
  px: gutters,
}

export const searchPageStyles = {
  hero: {
    bgcolor: 'surfaces.hero',
  },
  heroContent: {
    ...content,
    pt: {
      xs: spacings.xxl,
      sm: spacings.sectionWide,
    },
    pb: {
      xs: `calc(${cardOverlap} + ${spacings.xxl})`,
      sm: `calc(${cardOverlap} + ${spacings.section})`,
    },
  },
  searchContent: {
    ...content,
    position: 'relative',
    mt: `-${cardOverlap}`,
    pb: {
      xs: spacings.xxl,
      sm: spacings.sectionWide,
    },
  },
} as const
