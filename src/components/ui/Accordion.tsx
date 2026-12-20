import { ChevronDown } from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { cn } from '@/lib/cn'

export function Accordion({ items }: { items: { title: string; content: ReactNode }[] }) {
  const [open, setOpen] = useState<number | null>(0)
  return (
    <div className="divide-y divide-border rounded-lg border border-border bg-surface">
      {items.map((item, index) => {
        const expanded = open === index
        return (
          <div key={item.title}>
            <button
              type="button"
              className="flex w-full items-center justify-between px-4 py-3 text-left text-sm font-medium text-text"
              onClick={() => setOpen(expanded ? null : index)}
              aria-expanded={expanded}
            >
              {item.title}
              <ChevronDown className={cn('h-4 w-4 text-muted transition-transform', expanded && 'rotate-180')} />
            </button>
            {expanded ? <div className="px-4 pb-4 text-sm text-muted">{item.content}</div> : null}
          </div>
        )
      })}
    </div>
  )
}
