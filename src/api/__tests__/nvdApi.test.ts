import { http, HttpResponse } from 'msw'
import { setupServer } from 'msw/node'
import { afterAll, afterEach, beforeAll, describe, expect, it } from 'vitest'
import { createStore } from '../../store/store'
import { mockedCve, mockedNvdResponse } from '../../testing/mockedNvdResponses'
import { nvdApi } from '../nvdApi'

const endpoint = 'https://services.nvd.nist.gov/rest/json/cves/2.0'
const server = setupServer()
beforeAll(() => server.listen({ onUnhandledFrame: 'error' }))
afterEach(() => server.resetHandlers())
afterAll(() => server.close())

describe('When the search endpoint returns an empty page', () => {
  it('should return an empty list rather than an error', async () => {
    server.use(http.get(endpoint, () => HttpResponse.json(mockedNvdResponse([]))))
    const store = createStore()
    const result = await store
      .dispatch(
        nvdApi.endpoints.search.initiate(
          {
            q: 'Safari',
            severity: '',
            page: 1,
            isExact: false,
            isKevOnly: false,
          },
          { subscribe: false },
        ),
      )
      .unwrap()

    expect(result).toEqual({ total: 0, records: [] })
    store.dispatch(nvdApi.util.resetApiState())
  })
})

describe('When a detail request returns no record', () => {
  it('should distinguish the missing CVE from an HTTP error', async () => {
    server.use(
      http.get(endpoint, ({ request }) => {
        expect(new URL(request.url).searchParams.get('cveIds')).toBe(mockedCve.id)
        return HttpResponse.json(mockedNvdResponse([]))
      }),
    )
    const store = createStore()
    const result = await store
      .dispatch(nvdApi.endpoints.detail.initiate(mockedCve.id, { subscribe: false }))
      .unwrap()

    expect(result).toBeNull()
    store.dispatch(nvdApi.util.resetApiState())
  })
})
