import { X } from 'lucide-react'
import { useToastStore } from '@/stores/toastStore'
import { cn } from '@/lib/cn'

const tones = {
  success: 'border-emerald-200 dark:border-emerald-500/20',
  error: 'border-rose-200 dark:border-rose-500/20',
  info: 'border-sky-200 dark:border-sky-500/20',
  warning: 'border-amber-200 dark:border-amber-500/20',
}

export function ToastViewport() {
  const toasts = useToastStore((state) => state.toasts)
  const dismiss = useToastStore((state) => state.dismiss)

  return (
    <div className="pointer-events-none fixed right-4 bottom-4 z-[60] flex w-[min(100%-2rem,22rem)] flex-col gap-2">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className={cn(
            'pointer-events-auto rounded-lg border bg-surface px-4 py-3 shadow-float',
            tones[toast.tone],
          )}
        >
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-sm font-medium text-text">{toast.title}</p>
              {toast.description ? <p className="mt-0.5 text-xs text-muted">{toast.description}</p> : null}
            </div>
            <button type="button" aria-label="Dismiss" onClick={() => dismiss(toast.id)}>
              <X className="h-4 w-4 text-muted" />
            </button>
          </div>
        </div>
      ))}
    </div>
  )
}
