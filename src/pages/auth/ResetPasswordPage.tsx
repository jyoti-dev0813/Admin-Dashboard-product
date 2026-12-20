import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { AuthLayout } from '@/pages/auth/AuthLayout'
import { toast } from '@/stores/toastStore'

const schema = z
  .object({
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirm: z.string(),
  })
  .refine((values) => values.password === values.confirm, {
    message: 'Passwords do not match',
    path: ['confirm'],
  })

export function ResetPasswordPage() {
  const navigate = useNavigate()
  const form = useForm<{ password: string; confirm: string }>({
    resolver: zodResolver(schema),
    defaultValues: { password: '', confirm: '' },
  })

  return (
    <AuthLayout title="Reset password" description="Demo only. The new password is not stored on a server.">
      <form
        className="space-y-4"
        onSubmit={form.handleSubmit(() => {
          toast('Password updated for this demo session')
          navigate('/login')
        })}
      >
        <Input label="New password" type="password" error={form.formState.errors.password?.message} {...form.register('password')} />
        <Input label="Confirm password" type="password" error={form.formState.errors.confirm?.message} {...form.register('confirm')} />
        <Button type="submit" className="w-full">
          Update password
        </Button>
      </form>
    </AuthLayout>
  )
}
