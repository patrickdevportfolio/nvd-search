import { describe, expect, it } from 'vitest'
import { getScore } from '../getScore'
import { mockedCve } from '../../../testing/mockedNvdResponses'

describe('When NVD has published a score', () => {
  it('should return the score, version and severity', () => {
    expect(getScore(mockedCve.metrics)).toMatchObject({
      version: '3.1',
      value: 8.1,
      severity: 'HIGH',
    })
  })
})

describe('When a legacy score has no severity in cvssData', () => {
  it('should keep the severity from the metric', () => {
    expect(
      getScore({
        cvssMetricV2: [
          { baseSeverity: 'MEDIUM', cvssData: { version: '2.0', baseScore: 5 } },
        ],
      }),
    ).toMatchObject({ severity: 'MEDIUM', value: 5 })
  })
})
