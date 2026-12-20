import type { InputHTMLAttributes } from 'react'

interface RadioProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label: string
}

export function Radio({ label, ...props }: RadioProps) {
  return (
    <label className="inline-flex items-center gap-2 text-sm text-text">
      <input type="radio" className="h-4 w-4 accent-[var(--brand-primary)]" {...props} />
      {label}
    </label>
  )
}
