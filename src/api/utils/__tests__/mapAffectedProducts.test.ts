import { describe, expect, it } from 'vitest'
import { mapAffectedProducts } from '../mapAffectedProducts'
import { mockedCve } from '../../../testing/mockedNvdResponses'

describe('When the CPE lists a vulnerable product with an exclusive upper bound', () => {
  it('should show the product and version range', () => {
    expect(mapAffectedProducts(mockedCve)).toEqual([
      { name: 'apple / safari', versions: 'Before 18.2' },
    ])
  })
})

describe('When the API supplies an affected product without CPE data', () => {
  it('should keep the reported product and versions', () => {
    expect(
      mapAffectedProducts({
        ...mockedCve,
        configurations: undefined,
        affected: [
          { affectedData: [{ vendor: 'Apple', product: 'Safari', versions: '18.1' }] },
        ],
      }),
    ).toEqual([{ name: 'Apple / Safari', versions: '18.1' }])
  })
})
