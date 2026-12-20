import type { InputHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface DatePickerProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

export function DatePicker({ className, label, error, ...props }: DatePickerProps) {
  return (
    <label className="block space-y-1.5">
      {label ? <span className="text-sm font-medium text-text">{label}</span> : null}
      <input
        type="date"
        className={cn(
          'h-10 w-full rounded-md border border-border bg-surface px-3 text-sm text-text focus:border-primary focus:shadow-[0_0_0_3px_var(--ring)]',
          error && 'border-danger',
          className,
        )}
        {...props}
      />
      {error ? <span className="text-xs text-danger">{error}</span> : null}
    </label>
  )
}
