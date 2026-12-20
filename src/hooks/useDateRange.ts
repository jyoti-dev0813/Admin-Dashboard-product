import { useMemo, useState } from 'react'

export type RangeKey = '7d' | '30d' | '90d' | '12m'

export function useDateRange(initial: RangeKey = '12m') {
  const [range, setRange] = useState<RangeKey>(initial)
  const months = useMemo(() => {
    if (range === '7d' || range === '30d') return 3
    if (range === '90d') return 6
    return 12
  }, [range])
  return { range, setRange, months }
}
