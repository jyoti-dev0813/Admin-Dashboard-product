import { AlertTriangle } from 'lucide-react'
import { Button } from '@/components/ui/Button'

export function ErrorState({
  title = 'Something went wrong',
  description = 'The view could not be loaded. Try again.',
  onRetry,
}: {
  title?: string
  description?: string
  onRetry?: () => void
}) {
  return (
    <div className="flex flex-col items-center justify-center px-6 py-16 text-center">
      <AlertTriangle className="h-6 w-6 text-danger" />
      <h3 className="mt-3 text-sm font-semibold text-text">{title}</h3>
      <p className="mt-1 text-sm text-muted">{description}</p>
      {onRetry ? (
        <Button className="mt-4" variant="outline" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  )
}
