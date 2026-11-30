import { act, renderHook } from '@testing-library/react'
import type { PropsWithChildren } from 'react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it, vi } from 'vitest'
import { useSearchControls } from '../useSearchControls'

function Wrapper({ children }: PropsWithChildren) {
  return <MemoryRouter initialEntries={['/?q=Safari&page=2']}>{children}</MemoryRouter>
}

describe('When a search filter changes on page two', () => {
  it('should keep the selected filter in the form and reset the search to page one after the pause', () => {
    vi.useFakeTimers()
    const { result } = renderHook(useSearchControls, { wrapper: Wrapper })
    act(() => result.current.change({ isKevOnly: true }))
    expect(result.current.value.isKevOnly).toBe(true)
    expect(result.current.active.page).toBe(2)
    act(() => vi.advanceTimersByTime(350))
    expect(result.current.active).toMatchObject({ isKevOnly: true, page: 1 })
  })
})
