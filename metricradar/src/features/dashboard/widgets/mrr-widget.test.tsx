import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { MrrWidget } from './mrr-widget'

vi.mock('lucide-react', () => {
  return {
    Minus: (props: Record<string, unknown>) => (
      <span data-testid="minus" {...props} />
    ),
    TrendingDown: (props: Record<string, unknown>) => (
      <span data-testid="down" {...props} />
    ),
    TrendingUp: (props: Record<string, unknown>) => (
      <span data-testid="up" {...props} />
    ),
  }
})

describe('MrrWidget', () => {
  it('should display the skeleton while loading', () => {
    render(
      <MrrWidget
        title="Receita recorrente mensal (MRR)"
        value={187_632.9}
        trend={0.052}
        isLoading
      />,
    )

    expect(
      screen.getByLabelText('Carregando receita recorrente mensal'),
    ).toHaveAttribute('aria-busy', 'true')
  })

  it('should formatted BRL and trend label', () => {
    render(
      <MrrWidget
        title="Receita recorrente mensal (MRR)"
        value={187_632.9}
        trend={0.052}
        isLoading={false}
      />,
    )

    expect(screen.getByText('Receita recorrente mensal (MRR)')).toBeInTheDocument()
    expect(screen.getByText('+5,2%')).toBeInTheDocument()
    expect(screen.getByText(/R\$/)).toBeInTheDocument()
    expect(screen.getByTestId('up')).toBeInTheDocument()
  })

  it('should negative trend with red styling and down icon', () => {
    render(
      <MrrWidget
        title="Receita recorrente mensal (MRR)"
        value={187_632.9}
        trend={-0.031}
        isLoading={false}
      />,
    )

    const trendRow = screen.getByText('-3,1%').closest('p')
    expect(trendRow).toHaveClass('text-red-600')
    expect(screen.getByTestId('down')).toBeInTheDocument()
  })

  it('should zero trend with neutral styling and minus icon', () => {
    render(
      <MrrWidget
        title="Receita recorrente mensal (MRR)"
        value={187_632.9}
        trend={0}
        isLoading={false}
      />,
    )

    const trendRow = screen.getByText('0,0%').closest('p')
    expect(trendRow).toHaveClass('text-gray-600')
    expect(screen.getByTestId('minus')).toBeInTheDocument()
  })
})

