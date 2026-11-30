import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { describe, expect, it, vi } from 'vitest'
import ResultsList from '..'
import { MemoryRouter } from 'react-router-dom'
import { mockedCve } from '../../../testing/mockedNvdResponses'
import { mapSummary } from '../../../api/utils/mapSummary'

describe('When there are more results than one page can display', () => {
  it('should show the current page and allow navigation to the next page', async () => {
    const onPageChange = vi.fn()
    const user = userEvent.setup()
    render(
      <MemoryRouter>
        <ResultsList
          records={[mapSummary(mockedCve)]}
          total={21}
          page={2}
          search="?q=Safari&page=2"
          onPageChange={onPageChange}
        />
      </MemoryRouter>,
    )
    expect(screen.getByText(/Page 2 of 3/)).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Go to page 3' }))
    expect(onPageChange).toHaveBeenCalledWith(3)
  })
})

describe('When browsing results on a phone', () => {
  it('should move through pages with horizontal swipes and ignore vertical scrolling', () => {
    vi.stubGlobal('matchMedia', () => ({
      matches: true,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
    }))
    const onPageChange = vi.fn()

    try {
      render(
        <MemoryRouter>
          <ResultsList
            records={[mapSummary(mockedCve)]}
            total={30}
            page={2}
            search="?q=Safari&page=2"
            onPageChange={onPageChange}
          />
        </MemoryRouter>,
      )

      const card = screen.getByRole('article')
      const swipe = (clientX: number, clientY: number) => {
        fireEvent.touchStart(card, {
          touches: [{ identifier: 0, clientX: 120, clientY: 120 }],
        })
        fireEvent.touchEnd(card, {
          touches: [],
          changedTouches: [{ identifier: 0, clientX, clientY }],
        })
      }

      swipe(125, 210)
      expect(onPageChange).not.toHaveBeenCalled()
      swipe(210, 125)
      expect(onPageChange).toHaveBeenLastCalledWith(3)
      swipe(30, 125)
      expect(onPageChange).toHaveBeenLastCalledWith(1)
    } finally {
      vi.unstubAllGlobals()
    }
  })
})
