import { fireEvent, render, screen } from '@testing-library/react'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { afterAll, beforeAll, describe, expect, it, vi } from 'vitest'
import SearchPage from '..'
import { createStore } from '../../../store/store'
import { mockedCve, mockedNvdResponse } from '../../../testing/mockedNvdResponses'

const server = setupServer(
  http.get('https://services.nvd.nist.gov/rest/json/cves/2.0', () =>
    HttpResponse.json(mockedNvdResponse()),
  ),
)
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterAll(() => server.close())

describe('When the user submits a draft before the pause is over', () => {
  it('should start loading immediately', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })

    render(
      <Provider store={createStore()}>
        <MemoryRouter>
          <SearchPage />
        </MemoryRouter>
      </Provider>,
    )

    fireEvent.change(screen.getByRole('searchbox', { name: 'Keyword' }), {
      target: { value: 'Safari' },
    })
    fireEvent.submit(screen.getByRole('search', { name: 'Search vulnerabilities' }))
    expect(screen.getByRole('status', { name: 'Loading results' })).toBeVisible()

    vi.useRealTimers()
    expect(await screen.findByRole('link', { name: mockedCve.id })).toBeVisible()
  })
})
