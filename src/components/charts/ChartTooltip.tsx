import { formatCurrency, formatNumber } from '@/lib/format'

interface TooltipPayload {
  name?: string
  value?: number | string
  color?: string
}

export function ChartTooltip({
  active,
  payload,
  label,
  currency = false,
}: {
  active?: boolean
  payload?: TooltipPayload[]
  label?: string
  currency?: boolean
}) {
  if (!active || !payload?.length) return null
  return (
    <div className="rounded-lg border border-border bg-surface px-3 py-2 shadow-float">
      {label ? <p className="mb-1 text-xs font-medium text-text">{label}</p> : null}
      {payload.map((item) => (
        <p key={String(item.name)} className="text-xs text-muted">
          <span className="mr-2 inline-block h-2 w-2 rounded-full" style={{ background: item.color }} />
          {item.name}:{' '}
          <span className="font-medium text-text">
            {typeof item.value === 'number'
              ? currency
                ? formatCurrency(item.value)
                : formatNumber(item.value)
              : item.value}
          </span>
        </p>
      ))}
    </div>
  )
}
