import { contentWidth, gutters } from '../../theme/layout'

const cardOverlap = 20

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
      xs: 3,
      sm: 5,
    },
    pb: {
      xs: `${cardOverlap + 24}px`,
      sm: `${cardOverlap + 32}px`,
    },
  },
  searchContent: {
    ...content,
    position: 'relative',
    mt: `-${cardOverlap}px`,
    pb: {
      xs: 3,
      sm: 5,
    },
  },
} as const
