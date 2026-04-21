import { render, screen } from '@testing-library/react'
import { act } from 'react'
import { describe, expect, it, vi } from 'vitest'

import App from './App'

vi.mock('@/mocks/metrics', () => {
  return {
    fetchDashboardMetrics: vi.fn().mockResolvedValue({
      mrrBrl: 187_632.9,
      monthOverMonthChange: 0.052,
      churnRate: 0.024,
      nps: 47,
    }),
  }
})

describe('App dashboard', () => {
  it('should display skeletons first, then render metrics', async () => {
    vi.useFakeTimers()
    vi.clearAllMocks()

    render(<App />)

    expect(screen.getByText('MetricRadar')).toBeInTheDocument()

    expect(
      screen.getByLabelText('Carregando receita recorrente mensal'),
    ).toBeInTheDocument()
    expect(screen.getByLabelText('Carregando churn rate')).toBeInTheDocument()
    expect(screen.getByLabelText('Carregando NPS')).toBeInTheDocument()

    await act(async () => {
      await vi.advanceTimersByTimeAsync(900)
      // flush microtasks from the Promise chain
      await Promise.resolve()
    })

    expect(screen.getByText('+5,2%')).toBeInTheDocument()
    expect(screen.getByText('-2,4%')).toBeInTheDocument()
    expect(screen.getByText('47')).toBeInTheDocument()

    vi.useRealTimers()
  })

  it('should not update state if unmounted before the fetch resolves', async () => {
    vi.useFakeTimers()
    vi.clearAllMocks()

    let resolveSnapshot: ((value: unknown) => void) | undefined
    const metrics = await import('@/mocks/metrics')
    vi.mocked(metrics.fetchDashboardMetrics).mockImplementation(() => {
      return new Promise((resolve) => {
        resolveSnapshot = resolve
      }) as never
    })

    const { unmount } = render(<App />)

    await act(async () => {
      await vi.advanceTimersByTimeAsync(900)
      await Promise.resolve()
    })

    expect(vi.mocked(metrics.fetchDashboardMetrics)).toHaveBeenCalledTimes(1)
    unmount()

    await act(async () => {
      resolveSnapshot?.({
        mrrBrl: 187_632.9,
        monthOverMonthChange: 0.052,
        churnRate: 0.024,
        nps: 47,
      })
      await Promise.resolve()
    })

    expect(screen.queryByText('+5,2%')).not.toBeInTheDocument()
    expect(screen.queryByText('-2,4%')).not.toBeInTheDocument()
    expect(screen.queryByText('47')).not.toBeInTheDocument()

    vi.useRealTimers()
  })
})

