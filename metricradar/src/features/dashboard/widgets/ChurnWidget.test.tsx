import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ChurnWidget } from './ChurnWidget'

describe('ChurnWidget', () => {
  it('should display the skeleton while loading', () => {
    render(<ChurnWidget title="Churn Rate" value={0.024} isLoading />)
    expect(
      screen.getByLabelText('Carregando churn rate'),
    ).toHaveAttribute('aria-busy', 'true')
  })

  it('should format churn rate as negative with one decimal', () => {
    render(<ChurnWidget title="Churn Rate" value={0.024} isLoading={false} />)
    expect(screen.getByText('Churn Rate')).toBeInTheDocument()
    expect(screen.getByText('-2,4%')).toBeInTheDocument()
  })

  it('should force negative sign even if value is negative', () => {
    render(<ChurnWidget title="Churn Rate" value={-0.031} isLoading={false} />)
    expect(screen.getByText('-3,1%')).toBeInTheDocument()
  })
})

