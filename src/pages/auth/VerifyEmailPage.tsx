import { MailCheck } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { AuthLayout } from '@/pages/auth/AuthLayout'
import { toast } from '@/stores/toastStore'

export function VerifyEmailPage() {
  const navigate = useNavigate()
  return (
    <AuthLayout title="Verify your email" description="This screen demonstrates the verification step in a frontend-only flow.">
      <div className="text-center">
        <MailCheck className="mx-auto h-8 w-8 text-primary" />
        <p className="mt-3 text-sm text-muted">
          We simulated a verification email. Confirm below to continue into the workspace.
        </p>
        <Button
          className="mt-5 w-full"
          onClick={() => {
            toast('Email verified for this demo')
            navigate('/dashboard')
          }}
        >
          I have verified my email
        </Button>
        <Link to="/login" className="mt-3 inline-block text-sm text-primary">
          Back to sign in
        </Link>
      </div>
    </AuthLayout>
  )
}
