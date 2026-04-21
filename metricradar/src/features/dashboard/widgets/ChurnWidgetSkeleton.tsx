import { Skeleton } from '@/components/ui/skeleton'

export function ChurnWidgetSkeleton() {
  return (
    <section
      className="flex w-full flex-col rounded-xl border border-[var(--border)] bg-[var(--bg)] p-6 text-left shadow-sm"
      aria-busy="true"
      aria-label="Carregando churn rate"
    >
      <Skeleton className="h-4 w-28" />
      <Skeleton className="mt-4 h-10 w-36" />
    </section>
  )
}
