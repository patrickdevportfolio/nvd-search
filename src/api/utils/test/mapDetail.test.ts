import { describe, expect, it } from 'vitest'
import { mockedCve } from '../../../testing/mockedNvdResponses'
import { mapDetail } from '../mapDetail'

describe('When a CVE contains repeated or unsafe references', () => {
  it('should include each public HTTP reference once', () => {
    expect(mapDetail(mockedCve).references).toEqual(['https://example.com/advisory'])
  })
})
