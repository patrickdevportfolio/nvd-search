import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import CveCard from '..'
import { MemoryRouter } from 'react-router-dom'
import { mockedCve } from '../../../testing/mockedNvdResponses'
import { mapSummary } from '../../../api/utils/mapSummary'

describe('When a result includes a known exploited CVE', () => {
  it('should provide the CVE link, description, date and KEV label', () => {
    render(
      <MemoryRouter>
        <CveCard
          record={mapSummary(mockedCve)}
          search="?q=Safari"
        />
      </MemoryRouter>,
    )
    expect(screen.getByRole('link', { name: mockedCve.id })).toHaveAttribute(
      'href',
      '/cve/' + mockedCve.id,
    )
    expect(screen.getByText('An example Safari vulnerability.')).toBeVisible()
    expect(screen.getByText(/Jan 2, 2025/)).toBeVisible()
    expect(screen.getByText('Known exploited')).toBeVisible()
  })
})
