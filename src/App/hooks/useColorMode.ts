import { useEffect, useState } from 'react'

const themeKey = 'nvd-search:theme'

export function useColorMode() {
  const [isDark, setIsDark] = useState(() => {
    try {
      return localStorage.getItem(themeKey) !== 'light'
    } catch {
      return true
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(themeKey, isDark ? 'dark' : 'light')
    } catch {
      // The selected mode still works for this visit when storage is disabled.
    }
  }, [isDark])

  return {
    isDark,
    setIsDark,
  }
}
