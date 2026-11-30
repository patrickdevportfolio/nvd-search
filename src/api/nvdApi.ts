import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import type { CveDetail, SearchResults } from './models.types'
import type { NvdResponse, SearchQuery } from './nvd.types'
import { buildSearchPath } from './utils/buildSearchPath'
import { mapDetail } from './utils/mapDetail'
import { mapSummary } from './utils/mapSummary'

export const nvdApi = createApi({
  reducerPath: 'nvd',
  baseQuery: fetchBaseQuery({
    baseUrl: new URL('/api/nvd/cves', window.location.origin).href,
    timeout: 15_000,
  }),
  endpoints: (build) => ({
    search: build.query<SearchResults, SearchQuery>({
      query: buildSearchPath,
      transformResponse: (response: NvdResponse) => ({
        total: response.totalResults,
        records: response.vulnerabilities.map(({ cve }) => mapSummary(cve)),
      }),
    }),
    detail: build.query<CveDetail | null, string>({
      query: (id) => '?cveIds=' + encodeURIComponent(id),
      transformResponse: (response: NvdResponse) => {
        const cve = response.vulnerabilities[0]?.cve

        if (!cve) {
          return null
        }

        return mapDetail(cve)
      },
    }),
  }),
})

export const { useSearchQuery, useDetailQuery } = nvdApi
