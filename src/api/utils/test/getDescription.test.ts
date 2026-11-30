import { describe, expect, it } from 'vitest'
import { getDescription } from '../getDescription'

describe('When the English text is blank', () => {
  it('should use the available description', () => {
    expect(
      getDescription([
        { lang: 'en', value: ' ' },
        { lang: 'sv', value: ' Beskrivning ' },
      ]),
    ).toBe('Beskrivning')
  })
})

describe('When the record has no description', () => {
  it('should explain that the description is missing', () => {
    expect(getDescription(undefined)).toBe('No description available.')
  })
})
