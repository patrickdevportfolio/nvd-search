import { act, renderHook } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { useColorMode } from '../useColorMode'

describe('When a visitor chooses a theme', () => {
  it('should default to dark and restore a saved light preference', () => {
    const { result, unmount } = renderHook(useColorMode)
    expect(result.current.isDark).toBe(true)
    act(() => result.current.setIsDark(false))
    unmount()
    expect(renderHook(useColorMode).result.current.isDark).toBe(false)
  })
})
