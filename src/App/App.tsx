import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Box, CssBaseline, Link, Stack, ThemeProvider, Typography } from '@mui/material'
import { Provider } from 'react-redux'
import { Link as RouterLink, Route, Routes, useLocation } from 'react-router-dom'
import AppHeader from '../components/AppHeader'
import StatusPanel from '../components/StatusPanel'
import { createStore } from '../store/store'
import { contentWidth, gutters, spacings } from '../theme/layout'
import { darkTheme, lightTheme } from '../theme/theme'
import DetailPage from '../views/DetailPage'
import SearchPage from '../views/SearchPage'
import type { SearchScrollPosition } from '../views/SearchPage/SearchPage.types'
import { useColorMode } from './hooks/useColorMode'

export default function App() {
  const [store] = useState(createStore)
  const { isDark, setIsDark } = useColorMode()
  const main = useRef<HTMLElement>(null)
  const searchScrollRef = useRef<SearchScrollPosition>(null)
  const { pathname } = useLocation()
  const previous = useRef(pathname)

  useEffect(() => {
    const previousRestoration = window.history.scrollRestoration
    window.history.scrollRestoration = 'manual'

    return () => {
      window.history.scrollRestoration = previousRestoration
    }
  }, [])

  useLayoutEffect(() => {
    if (previous.current === pathname) {
      return
    }

    previous.current = pathname
    window.scrollTo({ top: 0 })
    main.current?.focus({ preventScroll: true })
  }, [pathname])

  return (
    <Provider store={store}>
      <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
        <CssBaseline />
        <Stack sx={{ minHeight: '100dvh' }}>
          <Box
            component="a"
            href="#main-content"
            sx={{
              position: 'fixed',
              top: 12,
              left: 12,
              zIndex: 1500,
              p: spacings.md,
              color: 'text.primary',
              bgcolor: 'background.paper',
              transform: 'translateY(-200%)',
              '&:focus': { transform: 'none' },
            }}
          >
            Skip to content
          </Box>
          <AppHeader
            isDark={isDark}
            onThemeChange={setIsDark}
          />
          <Box
            component="main"
            id="main-content"
            ref={main}
            tabIndex={-1}
            sx={{ flex: 1, '&:focus': { outline: 'none' } }}
          >
            <Routes>
              <Route
                path="/"
                element={<SearchPage searchScrollRef={searchScrollRef} />}
              />
              <Route
                path="/cve/:cveId"
                element={<DetailPage />}
              />
              <Route
                path="*"
                element={
                  <Stack
                    spacing={spacings.lg}
                    sx={{
                      maxWidth: contentWidth,
                      mx: 'auto',
                      px: gutters,
                      py: spacings.section,
                    }}
                  >
                    <StatusPanel
                      kind="empty"
                      title="Page not found"
                      message="This address does not match a page."
                    />
                    <Link
                      component={RouterLink}
                      to="/"
                    >
                      Back to search
                    </Link>
                  </Stack>
                }
              />
            </Routes>
          </Box>
          <Box
            component="footer"
            sx={{ borderTop: 1, borderColor: 'divider' }}
          >
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ maxWidth: contentWidth, mx: 'auto', px: gutters, py: spacings.xl }}
            >
              Data from the{' '}
              <Link
                href="https://nvd.nist.gov/"
                target="_blank"
                rel="noopener noreferrer"
              >
                National Vulnerability Database
              </Link>
            </Typography>
          </Box>
        </Stack>
      </ThemeProvider>
    </Provider>
  )
}
