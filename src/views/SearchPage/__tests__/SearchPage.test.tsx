import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import SearchPage from '..'
import { createStore } from '../../../store/store'
import {
  mockedNvdEndpoint,
  mockedCve,
  mockedNvdResponse,
} from '../../../testing/mockedNvdResponses'

const server = setupServer(
  http.get(mockedNvdEndpoint, () => HttpResponse.json(mockedNvdResponse())),
)
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterEach(() => server.resetHandlers())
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

describe('When the user repeats the current search', () => {
  it('should replace cached results with freshly fetched results', async () => {
    let hasReturnedInitialResults = false
    const updatedCve = {
      ...mockedCve,
      descriptions: [{ lang: 'en', value: 'Freshly updated vulnerability details.' }],
    }

    server.use(
      http.get(mockedNvdEndpoint, () => {
        if (!hasReturnedInitialResults) {
          hasReturnedInitialResults = true
          return HttpResponse.json(mockedNvdResponse())
        }

        return HttpResponse.json(mockedNvdResponse([updatedCve]))
      }),
    )

    const user = userEvent.setup()

    render(
      <Provider store={createStore()}>
        <MemoryRouter initialEntries={['/?q=Microsoft']}>
          <SearchPage />
        </MemoryRouter>
      </Provider>,
    )

    expect(await screen.findByText('An example Safari vulnerability.')).toBeVisible()
    await user.click(screen.getByRole('button', { name: 'Search' }))

    expect(
      await screen.findByText('Freshly updated vulnerability details.'),
    ).toBeVisible()
  })
})

describe('When NVD rate-limits a search', () => {
  it.each([
    ['JSON', () => HttpResponse.json({}, { status: 429 })],
    ['plain text', () => HttpResponse.text('Too Many Requests', { status: 429 })],
  ] as const)(
    'should explain the limit and allow retry with a %s response',
    async (_, respond) => {
      server.use(
        http.get(mockedNvdEndpoint, respond, {
          once: true,
        }),
      )
      const user = userEvent.setup()

      render(
        <Provider store={createStore()}>
          <MemoryRouter initialEntries={['/?q=Microsoft']}>
            <SearchPage />
          </MemoryRouter>
        </Provider>,
      )

      expect(await screen.findByRole('alert')).toHaveTextContent('Too many requests')
      await user.click(screen.getByRole('button', { name: 'Try again' }))
      expect(await screen.findByRole('link', { name: mockedCve.id })).toBeVisible()
    },
  )
})
