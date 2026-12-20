import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { Logo } from '@/components/layout/Logo'
import { branding } from '@/config/branding'

export function AuthLayout({
  title,
  description,
  children,
}: {
  title: string
  description: string
  children: ReactNode
}) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <div className="hidden bg-sidebar p-10 text-white lg:flex lg:flex-col">
        <Logo light />
        <div className="mt-auto max-w-md">
          <p className="text-3xl font-semibold tracking-tight">{branding.tagline}</p>
          <p className="mt-3 text-sm text-slate-400">
            A frontend demo workspace with local mock data. Authentication is simulated in the browser
            and is not a secure production login.
          </p>
        </div>
      </div>
      <div className="flex items-center justify-center bg-bg p-6">
        <div className="w-full max-w-md rounded-xl border border-border bg-surface p-6 shadow-card">
          <div className="mb-6 lg:hidden">
            <Logo />
          </div>
          <h1 className="text-xl font-semibold text-text">{title}</h1>
          <p className="mt-1 text-sm text-muted">{description}</p>
          <div className="mt-6">{children}</div>
          <p className="mt-6 text-center text-xs text-muted">
            <Link to="/" className="hover:text-text">
              Back to product site
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
