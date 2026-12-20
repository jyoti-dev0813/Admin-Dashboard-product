import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { AuthLayout } from '@/pages/auth/AuthLayout'
import { toast } from '@/stores/toastStore'

const schema = z.object({ email: z.email('Enter a valid email') })

export function ForgotPasswordPage() {
  const form = useForm<{ email: string }>({
    resolver: zodResolver(schema),
    defaultValues: { email: '' },
  })

  return (
    <AuthLayout title="Forgot password" description="This demo simulates a reset email. No message is sent.">
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(() => {
          toast('Reset link simulated', 'info', 'Open the reset password page to continue the demo.')
        })}
      >
        <Input label="Email" type="email" error={form.formState.errors.email?.message} {...form.register('email')} />
        <Button type="submit" className="w-full">
          Send reset link
        </Button>
      </form>
      <p className="mt-4 text-center text-sm">
        <Link to="/reset-password" className="text-primary">
          Continue to reset password
        </Link>
      </p>
    </AuthLayout>
  )
}
