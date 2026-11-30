import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ScrollToTop from '..'

describe('When the search field scrolls out of view above the screen', () => {
  it('should offer a way back to the top and return focus to the search field', async () => {
    let update: IntersectionObserverCallback | undefined
    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        constructor(callback: IntersectionObserverCallback) {
          update = callback
        }

        observe() {}
        disconnect() {}
      },
    )

    try {
      const input = document.createElement('input')
      document.body.append(input)
      const user = userEvent.setup()

      try {
        render(<ScrollToTop searchInput={{ current: input }} />)
        expect(screen.queryByRole('button', { name: 'Back to top' })).toBeNull()

        act(() => {
          update?.(
            [
              { isIntersecting: false, boundingClientRect: { bottom: -1 } },
            ] as IntersectionObserverEntry[],
            {} as IntersectionObserver,
          )
        })

        await user.tab()
        await user.tab()
        expect(screen.getByRole('button', { name: 'Back to top' })).toHaveFocus()
        await user.keyboard('{Enter}')
        expect(input).toHaveFocus()
        expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 0 })
      } finally {
        input.remove()
      }
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
