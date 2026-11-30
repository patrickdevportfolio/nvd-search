import ArrowUpward from '@mui/icons-material/ArrowUpward'
import { IconButton, useMediaQuery, useTheme } from '@mui/material'
import { useEffect, useState } from 'react'
import { spacings } from '../../theme/layout'
import type { ScrollToTopProps } from './ScrollToTop.types'

export default function ScrollToTop({ searchInput }: ScrollToTopProps) {
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))
  const [isSearchAboveViewport, setIsSearchAboveViewport] = useState(false)

  useEffect(() => {
    const input = searchInput.current
    if (!isMobile || !input || typeof IntersectionObserver === 'undefined') {
      return
    }

    const observer = new IntersectionObserver(([entry]) => {
      setIsSearchAboveViewport(
        Boolean(entry && !entry.isIntersecting && entry.boundingClientRect.bottom <= 0),
      )
    })
    observer.observe(input)

    return () => observer.disconnect()
  }, [isMobile, searchInput])

  if (!isMobile || !isSearchAboveViewport) {
    return null
  }

  return (
    <IconButton
      aria-label="Back to top"
      onClick={(event) => {
        window.scrollTo({ top: 0 })

        if (event.detail === 0) {
          searchInput.current?.focus({ preventScroll: true })
        }
      }}
      sx={{
        position: 'fixed',
        bottom: `calc(${spacings.lg} + env(safe-area-inset-bottom))`,
        right: `calc(${spacings.lg} + env(safe-area-inset-right))`,
        zIndex: (theme) => theme.zIndex.fab,
        width: 44,
        height: 44,
        color: 'primary.main',
        bgcolor: 'background.paper',
        border: 1,
        borderColor: 'divider',
        boxShadow: 2,
        '&:hover': { bgcolor: 'background.paper' },
      }}
    >
      <ArrowUpward />
    </IconButton>
  )
}
