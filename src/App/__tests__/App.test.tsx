import { act, fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { MemoryRouter, useNavigate } from 'react-router-dom'
import { afterAll, afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import App from '..'
import {
  mockedCve,
  mockedNvdEndpoint,
  mockedNvdResponse,
  mockedSecondCve,
} from '../../testing/mockedNvdResponses'

const server = setupServer()
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

function open(path = '/') {
  return render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

describe('When the user types a keyword', () => {
  it('should wait for a pause and show the results', async () => {
    vi.useFakeTimers({ toFake: ['setTimeout', 'clearTimeout'] })
    server.use(
      http.get(mockedNvdEndpoint, () => HttpResponse.json(mockedNvdResponse())),
    )
    open()
    fireEvent.change(screen.getByRole('searchbox'), { target: { value: 'Safari' } })
    act(() => vi.advanceTimersByTime(349))
    expect(screen.getByText('Start with a search')).toBeVisible()
    act(() => vi.advanceTimersByTime(1))
    expect(screen.getByRole('status', { name: 'Loading results' })).toBeVisible()
    vi.useRealTimers()
    expect(await screen.findByRole('link', { name: mockedCve.id })).toBeVisible()
  })
})

describe('When the user opens a CVE from a shared search', () => {
  it.each(['Back to search', 'Browser back'])(
    'should restore the previous scroll position after using %s',
    async (backAction) => {
      function BrowserBack() {
        const navigate = useNavigate()
        return <button onClick={() => navigate(-1)}>Browser back</button>
      }

      server.use(
        http.get(mockedNvdEndpoint, () => HttpResponse.json(mockedNvdResponse())),
      )
      const scrollY = vi.spyOn(window, 'scrollY', 'get').mockReturnValue(720)

      try {
        const user = userEvent.setup()
        render(
          <MemoryRouter initialEntries={['/?q=Safari&page=2']}>
            <BrowserBack />
            <App />
          </MemoryRouter>,
        )

        await user.click(await screen.findByRole('link', { name: mockedCve.id }))
        expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 0 })
        scrollY.mockReturnValue(0)

        await user.click(screen.getByText(backAction, { exact: true }))
        expect(await screen.findByRole('link', { name: mockedCve.id })).toBeVisible()
        expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 720 })
      } finally {
        scrollY.mockRestore()
      }
    },
  )

  it('should preserve the search options and page on return', async () => {
    server.use(
      http.get(mockedNvdEndpoint, ({ request }) => {
        const params = new URL(request.url).searchParams
        if (params.get('cveIds') === mockedCve.id) {
          return HttpResponse.json(mockedNvdResponse())
        }
        if (
          params.get('keywordSearch') === 'Safari browser' &&
          params.has('hasKev') &&
          params.has('keywordExactMatch') &&
          params.get('cvssV3Severity') === 'HIGH'
        ) {
          return HttpResponse.json(
            mockedNvdResponse(
              [params.get('startIndex') === '10' ? mockedCve : mockedSecondCve],
              12,
            ),
          )
        }
        return HttpResponse.json(mockedNvdResponse([]))
      }),
    )
    const user = userEvent.setup()
    open('/?q=Safari+browser&severity=HIGH&kev=1&exact=1&page=2')
    await user.click(await screen.findByRole('link', { name: mockedCve.id }))
    expect(await screen.findByRole('heading', { name: mockedCve.id })).toBeVisible()
    expect(screen.getByRole('link', { name: /view on nvd/i })).toHaveAttribute(
      'target',
      '_blank',
    )
    expect(screen.getByText('Before 18.2')).toBeVisible()
    await user.click(screen.getByRole('link', { name: 'Back to search' }))
    expect(await screen.findByRole('link', { name: mockedCve.id })).toBeVisible()
    expect(screen.getByRole('searchbox')).toHaveValue('Safari browser')
    expect(screen.getByRole('checkbox', { name: 'Known exploited only' })).toBeChecked()
    expect(screen.getByRole('checkbox', { name: 'Exact phrase' })).toBeChecked()
    expect(screen.getByText(/Page 2 of 2/)).toBeVisible()
  })
})

describe('When the API reports an error', () => {
  it('should let the user retry a search and get an empty state', async () => {
    server.use(
      http.get(mockedNvdEndpoint, () => HttpResponse.error(), { once: true }),
      http.get(mockedNvdEndpoint, () => HttpResponse.json(mockedNvdResponse([]))),
    )
    const user = userEvent.setup()
    open('/?q=Safari')
    expect(await screen.findByRole('alert')).toHaveTextContent('Search unavailable')
    await user.click(screen.getByRole('button', { name: 'Try again' }))
    expect(await screen.findByText('No vulnerabilities found')).toBeVisible()
  })
})

describe('When the user revisits the app', () => {
  it('should restore a selected light theme and default to dark on first visit', async () => {
    const user = userEvent.setup()
    const { unmount } = open()
    expect(screen.getByRole('switch', { name: 'Dark mode' })).toBeChecked()
    await user.click(screen.getByRole('switch', { name: 'Dark mode' }))
    unmount()
    open()
    expect(screen.getByRole('switch', { name: 'Dark mode' })).not.toBeChecked()
  })
})
