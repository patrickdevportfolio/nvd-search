import { render, screen } from '@testing-library/react'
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
