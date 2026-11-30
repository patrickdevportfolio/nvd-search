import { describe, expect, it } from 'vitest'
import { mapSummary } from '../mapSummary'
import { mockedCve } from '../../../testing/mockedNvdResponses'

describe('When a catalog entry has no CVSS score', () => {
  it('should show the description and keep the score absent', () => {
    expect(mapSummary({ ...mockedCve, metrics: {} })).toMatchObject({
      id: mockedCve.id,
      score: undefined,
      isKnownExploited: true,
      description: 'An example Safari vulnerability.',
    })
  })
})
