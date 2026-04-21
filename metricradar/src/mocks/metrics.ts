export type MrrSnapshot = {
  /** Valor de MRR em reais (BRL). */
  mrrBrl: number
  /** Variação mês a mês em fração (ex.: 0.052 = +5,2%). */
  monthOverMonthChange: number
}

export type DashboardSnapshot = MrrSnapshot & {
  /** Churn rate mensal em fração (ex.: 0.024 = 2,4%). */
  churnRate: number
  /** Net Promoter Score (inteiro). */
  nps: number
}

const MOCK_DASHBOARD_SNAPSHOT: DashboardSnapshot = {
  mrrBrl: 187_632.9,
  monthOverMonthChange: 0.052,
  churnRate: 0.024,
  nps: 47,
}

/**
 * Simula chamada à API de métricas (MRR).
 */
export function fetchMrrMetric(options?: {
  delayMs?: number
}): Promise<MrrSnapshot> {
  const delayMs = options?.delayMs ?? 900
  return new Promise((resolve) => {
    setTimeout(
      () =>
        resolve({
          mrrBrl: MOCK_DASHBOARD_SNAPSHOT.mrrBrl,
          monthOverMonthChange: MOCK_DASHBOARD_SNAPSHOT.monthOverMonthChange,
        }),
      delayMs,
    )
  })
}

/**
 * Simula chamada à API de métricas (snapshot do dashboard).
 */
export function fetchDashboardMetrics(options?: {
  delayMs?: number
}): Promise<DashboardSnapshot> {
  const delayMs = options?.delayMs ?? 900
  return new Promise((resolve) => {
    setTimeout(() => resolve(MOCK_DASHBOARD_SNAPSHOT), delayMs)
  })
}
