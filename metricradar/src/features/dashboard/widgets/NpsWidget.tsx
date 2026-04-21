import { NpsWidgetSkeleton } from './NpsWidgetSkeleton'

export type NpsWidgetProps = {
  title: string
  value: number
  isLoading: boolean
}

function formatNps(value: number): string {
  return new Intl.NumberFormat('pt-BR', {
    maximumFractionDigits: 0,
  }).format(Math.round(value))
}

export function NpsWidget({ title, value, isLoading }: NpsWidgetProps) {
  if (isLoading) {
    return <NpsWidgetSkeleton />
  }

  return (
    <section className="flex w-full flex-col rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 text-left shadow-sm">
      <h2 className="text-sm font-medium text-[var(--text)]">{title}</h2>
      <p className="mt-2 font-mono text-3xl font-semibold tracking-tight text-[var(--text-h)] tabular-nums">
        {formatNps(value)}
      </p>
    </section>
  )
}
