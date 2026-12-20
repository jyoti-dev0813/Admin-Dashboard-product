import { branding } from '@/config/branding'
import { cn } from '@/lib/cn'

export function Logo({ compact = false, light = false }: { compact?: boolean; light?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-sm font-semibold text-white">
        {branding.logoText}
      </span>
      {!compact ? (
        <span className={cn('text-sm font-semibold tracking-tight', light ? 'text-white' : 'text-text')}>
          {branding.shortName}
        </span>
      ) : null}
    </div>
  )
}
