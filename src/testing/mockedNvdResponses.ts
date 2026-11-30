import type { NvdCve, NvdResponse } from '../api/nvd.types'

export const mockedNvdEndpoint = window.location.origin + '/api/nvd/cves'

export const mockedCve: NvdCve = {
  id: 'CVE-2025-1234',
  published: '2025-01-02T00:00:00',
  lastModified: '2025-02-02T00:00:00',
  descriptions: [
    { lang: 'es', value: 'Una actualización.' },
    { lang: 'en', value: 'An example Safari vulnerability.' },
  ],
  cisaExploitAdd: '2025-02-01',
  metrics: {
    cvssMetricV31: [
      {
        type: 'Primary',
        cvssData: {
          version: '3.1',
          baseScore: 8.1,
          baseSeverity: 'HIGH',
        },
      },
    ],
  },
  configurations: [
    {
      nodes: [
        {
          cpeMatch: [
            {
              vulnerable: true,
              criteria: 'cpe:2.3:a:apple:safari:*:*:*:*:*:*:*:*',
              versionEndExcluding: '18.2',
            },
          ],
        },
      ],
    },
  ],
  references: [
    { url: 'https://example.com/advisory' },
    { url: 'https://example.com/advisory' },
    { url: 'javascript:example' },
  ],
}

export const mockedSecondCve: NvdCve = {
  ...mockedCve,
  id: 'CVE-2025-9999',
  metrics: {},
}

export function mockedNvdResponse(
  records: NvdCve[] = [mockedCve],
  totalResults = records.length,
): NvdResponse {
  return {
    totalResults,
    vulnerabilities: records.map((cve) => ({ cve })),
  }
}
