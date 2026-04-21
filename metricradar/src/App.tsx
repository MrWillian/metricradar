import { useEffect, useState } from 'react'

import { ChurnWidget } from '@/features/dashboard/widgets/ChurnWidget'
import { MrrWidget } from '@/features/dashboard/widgets/mrr-widget'
import { NpsWidget } from '@/features/dashboard/widgets/NpsWidget'
import { fetchDashboardMetrics } from '@/mocks/metrics'

function App() {
  const [isLoading, setIsLoading] = useState(true)

  const [mrrBrl, setMrrBrl] = useState(0)
  const [monthOverMonthChange, setMonthOverMonthChange] = useState(0)
  const [churnRate, setChurnRate] = useState(0)
  const [nps, setNps] = useState(0)

  useEffect(() => {
    let cancelled = false

    setIsLoading(true)

    const timer = setTimeout(() => {
      void fetchDashboardMetrics({ delayMs: 0 }).then((snapshot) => {
        if (cancelled) return
        setMrrBrl(snapshot.mrrBrl)
        setMonthOverMonthChange(snapshot.monthOverMonthChange)
        setChurnRate(snapshot.churnRate)
        setNps(snapshot.nps)
        setIsLoading(false)
      })
    }, 900)

    return () => {
      cancelled = true
      clearTimeout(timer)
    }
  }, [])

  return (
    <div className="flex min-h-svh flex-col px-6 py-10 text-left">
      <header className="mb-8">
        <h1 className="text-2xl font-semibold tracking-tight text-[var(--text-h)]">
          MetricRadar
        </h1>
        <p className="mt-1 text-[var(--text)]">
          Visão geral das métricas do produto.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <MrrWidget
          title="Receita recorrente mensal (MRR)"
          value={mrrBrl}
          trend={monthOverMonthChange}
          isLoading={isLoading}
        />
        <ChurnWidget title="Churn Rate" value={churnRate} isLoading={isLoading} />
        <NpsWidget title="NPS" value={nps} isLoading={isLoading} />
      </div>
    </div>
  )
}

export default App
