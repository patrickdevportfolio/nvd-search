import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ScrollToTop from '..'

describe('When the search field scrolls out of view above the screen', () => {
  it.each([
    { motion: 'normal motion', isReducedMotion: false, behavior: 'smooth' },
    { motion: 'reduced motion', isReducedMotion: true, behavior: 'instant' },
  ])(
    'should return to the top on desktop with $motion',
    async ({ isReducedMotion, behavior }) => {
      let update: IntersectionObserverCallback | undefined
      vi.stubGlobal('matchMedia', (query: string) => ({
        matches: isReducedMotion && query === '(prefers-reduced-motion: reduce)',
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
          expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 0, behavior })
        } finally {
          input.remove()
        }
      } finally {
        vi.unstubAllGlobals()
      }
    },
  )
})
