import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { Provider } from 'react-redux'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import DetailPage from '..'
import { createStore } from '../../../store/store'
import { mockedNvdResponse } from '../../../testing/mockedNvdResponses'

const endpoint = 'https://services.nvd.nist.gov/rest/json/cves/2.0'
const server = setupServer(
  http.get(endpoint, () => new HttpResponse(null, { status: 503 }), { once: true }),
  http.get(endpoint, () => HttpResponse.json(mockedNvdResponse([]))),
)
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterAll(() => server.close())

describe('When a direct CVE link has a temporary error', () => {
  it('should offer retry and then explain if the record is missing', async () => {
    const user = userEvent.setup()

    render(
      <Provider store={createStore()}>
        <MemoryRouter initialEntries={['/cve/CVE-2025-1234']}>
          <Routes>
            <Route
              path="/cve/:cveId"
              element={<DetailPage />}
            />
          </Routes>
        </MemoryRouter>
      </Provider>,
    )

    expect(await screen.findByRole('alert')).toHaveTextContent('Details unavailable')
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByText('CVE not found')).toBeVisible()
    expect(screen.getByRole('link', { name: 'Back to search' })).toHaveAttribute(
      'href',
      '/',
    )
  })
})
