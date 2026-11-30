import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CveRecord from '..'
import { mockedCve } from '../../../testing/mockedNvdResponses'
import { mapDetail } from '../../../api/utils/mapDetail'

describe('When the NVD record is available', () => {
  it('should show the dates, products and external sources', () => {
    render(<CveRecord record={mapDetail(mockedCve)} />)
    expect(screen.getByRole('heading', { name: mockedCve.id })).toBeVisible()
    expect(screen.getByText('Before 18.2')).toBeVisible()
    expect(screen.getByText(/Feb 2, 2025/)).toBeVisible()
    expect(screen.getByRole('link', { name: /view on nvd/i })).toHaveAttribute(
      'target',
      '_blank',
    )
    expect(
      screen.getByRole('link', { name: /example.com\/advisory/i }),
    ).toHaveAttribute('target', '_blank')
  })
})
