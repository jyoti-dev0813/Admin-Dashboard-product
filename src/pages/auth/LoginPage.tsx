import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Checkbox } from '@/components/ui/Checkbox'
import { Input } from '@/components/ui/Input'
import { branding } from '@/config/branding'
import { AuthLayout } from '@/pages/auth/AuthLayout'
import { useAuthStore } from '@/stores/authStore'
import { toast } from '@/stores/toastStore'

const schema = z.object({
  email: z.email('Enter a valid email'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  remember: z.boolean(),
})

type FormValues = z.infer<typeof schema>

export function LoginPage() {
  const navigate = useNavigate()
  const login = useAuthStore((state) => state.login)
  const [visible, setVisible] = useState(false)
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { email: branding.demoEmail, password: '', remember: true },
  })

  function onSubmit(values: FormValues) {
    const ok = login(values.email, values.password, values.remember)
    if (!ok) {
      toast('Invalid demo credentials', 'error', 'Use the demo email and password shown below.')
      return
    }
    toast('Signed in to the demo workspace')
    navigate('/dashboard')
  }

  function demoLogin() {
    form.setValue('email', branding.demoEmail)
    form.setValue('password', branding.demoPassword)
    onSubmit({ email: branding.demoEmail, password: branding.demoPassword, remember: true })
  }

  return (
    <AuthLayout title="Sign in" description="Frontend demo authentication. No real identity provider is connected.">
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
        <Input label="Email" type="email" error={form.formState.errors.email?.message} {...form.register('email')} />
        <div className="relative">
          <Input
            label="Password"
            type={visible ? 'text' : 'password'}
            error={form.formState.errors.password?.message}
            {...form.register('password')}
          />
          <button
            type="button"
            className="absolute top-8 right-3 text-muted"
            onClick={() => setVisible((value) => !value)}
            aria-label={visible ? 'Hide password' : 'Show password'}
          >
            {visible ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
          </button>
        </div>
        <div className="flex items-center justify-between">
          <Checkbox label="Remember me" {...form.register('remember')} />
          <Link to="/forgot-password" className="text-xs text-primary">
            Forgot password
          </Link>
        </div>
        <Button type="submit" className="w-full">
          Sign in
        </Button>
        <Button type="button" variant="outline" className="w-full" onClick={demoLogin}>
          Use demo account
        </Button>
      </form>
      <p className="mt-4 rounded-md bg-surface-2 px-3 py-2 text-xs text-muted">
        Demo credentials: {branding.demoEmail} / {branding.demoPassword}
      </p>
      <p className="mt-4 text-center text-sm text-muted">
        No account?{' '}
        <Link to="/register" className="text-primary">
          Create one
        </Link>
      </p>
    </AuthLayout>
  )
}
