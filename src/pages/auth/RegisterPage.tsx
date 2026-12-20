import { zodResolver } from '@hookform/resolvers/zod'
import { Eye, EyeOff } from 'lucide-react'
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import { AuthLayout } from '@/pages/auth/AuthLayout'
import { useAuthStore } from '@/stores/authStore'
import { toast } from '@/stores/toastStore'

const schema = z
  .object({
    name: z.string().min(2, 'Enter your name'),
    email: z.email('Enter a valid email'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirm: z.string(),
  })
  .refine((values) => values.password === values.confirm, {
    message: 'Passwords do not match',
    path: ['confirm'],
  })

type FormValues = z.infer<typeof schema>

export function RegisterPage() {
  const navigate = useNavigate()
  const registerUser = useAuthStore((state) => state.register)
  const [visible, setVisible] = useState(false)
  const form = useForm<FormValues>({
    resolver: zodResolver(schema),
    defaultValues: { name: '', email: '', password: '', confirm: '' },
  })

  function onSubmit(values: FormValues) {
    registerUser(values.name, values.email, values.password)
    toast('Demo account created')
    navigate('/verify-email')
  }

  return (
    <AuthLayout title="Create account" description="This register flow stores a local demo session only.">
      <form className="space-y-4" onSubmit={form.handleSubmit(onSubmit)}>
        <Input label="Full name" error={form.formState.errors.name?.message} {...form.register('name')} />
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
        <Input
          label="Confirm password"
          type={visible ? 'text' : 'password'}
          error={form.formState.errors.confirm?.message}
          {...form.register('confirm')}
        />
        <Button type="submit" className="w-full">
          Create demo account
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted">
        Already registered?{' '}
        <Link to="/login" className="text-primary">
          Sign in
        </Link>
      </p>
    </AuthLayout>
  )
}
