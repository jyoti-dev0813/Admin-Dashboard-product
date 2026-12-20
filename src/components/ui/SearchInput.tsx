import { Search } from 'lucide-react'
import type { InputHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface SearchInputProps extends InputHTMLAttributes<HTMLInputElement> {
  containerClassName?: string
}

export function SearchInput({ className, containerClassName, ...props }: SearchInputProps) {
  return (
    <div className={cn('relative', containerClassName)}>
      <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-muted" />
      <input
        type="search"
        className={cn(
          'h-9 w-full rounded-md border border-border bg-surface pr-3 pl-9 text-sm text-text placeholder:text-muted focus:border-primary focus:shadow-[0_0_0_3px_var(--ring)]',
          className,
        )}
        {...props}
      />
    </div>
  )
}
