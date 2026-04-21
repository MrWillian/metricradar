import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { NpsWidget } from './NpsWidget'

describe('NpsWidget', () => {
  it('should display the skeleton while loading', () => {
    render(<NpsWidget title="NPS" value={47} isLoading />)
    expect(screen.getByLabelText('Carregando NPS')).toHaveAttribute(
      'aria-busy',
      'true',
    )
  })

  it('should NPS as an integer (rounded)', () => {
    render(<NpsWidget title="NPS" value={47.6} isLoading={false} />)
    expect(screen.getByText('NPS')).toBeInTheDocument()
    expect(screen.getByText('48')).toBeInTheDocument()
  })
})

