import { ChurnWidgetSkeleton } from './ChurnWidgetSkeleton'

export type ChurnWidgetProps = {
  title: string
  value: number
  isLoading: boolean
}

function formatChurnRate(fraction: number): string {
  const pct = Math.abs(fraction) * 100
  const body = new Intl.NumberFormat('pt-BR', {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(pct)
  return `-${body}%`
}

export function ChurnWidget({ title, value, isLoading }: ChurnWidgetProps) {
  if (isLoading) {
    return <ChurnWidgetSkeleton />
  }

  return (
    <section className="flex w-full flex-col rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 text-left shadow-sm">
      <h2 className="text-sm font-medium text-[var(--text)]">{title}</h2>
      <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-red-600 tabular-nums">
        {formatChurnRate(value)}
      </p>
    </section>
  )
}
