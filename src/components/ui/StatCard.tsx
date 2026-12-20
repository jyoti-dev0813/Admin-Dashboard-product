import type { LucideIcon } from 'lucide-react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Card } from '@/components/ui/Card'
import { cn } from '@/lib/cn'

export function StatCard({
  label,
  value,
  change,
  icon: Icon,
}: {
  label: string
  value: string
  change: number
  icon: LucideIcon
}) {
  const positive = change >= 0
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium tracking-wide text-muted uppercase">{label}</p>
          <p className="mt-2 text-2xl font-semibold tracking-tight text-text">{value}</p>
        </div>
        <span className="rounded-lg bg-indigo-50 p-2 text-primary dark:bg-indigo-500/10">
          <Icon className="h-4 w-4" />
        </span>
      </div>
      <div className={cn('mt-3 inline-flex items-center gap-1 text-xs font-medium', positive ? 'text-success' : 'text-danger')}>
        {positive ? <ArrowUpRight className="h-3.5 w-3.5" /> : <ArrowDownRight className="h-3.5 w-3.5" />}
        {Math.abs(change).toFixed(1)}% vs last period
      </div>
    </Card>
  )
}
