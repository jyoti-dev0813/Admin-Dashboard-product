import { ArrowRight, Check, LayoutDashboard, Moon, Shield, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Accordion } from '@/components/ui/Accordion'
import { Button } from '@/components/ui/Button'
import { Card, CardBody } from '@/components/ui/Card'
import { Logo } from '@/components/layout/Logo'
import { branding } from '@/config/branding'

const features = [
  { title: 'Complete admin shell', body: 'Collapsible sidebar, global search, notifications, breadcrumbs, and theme switching.' },
  { title: 'Commerce modules', body: 'Users, products, orders, customers, and invoices with CRUD, filters, and export.' },
  { title: 'Analytics workspace', body: 'Revenue, acquisition, retention, and conversion charts with custom tooltips.' },
  { title: 'Reusable components', body: 'Buttons, tables, drawers, modals, forms, toasts, and empty states in one system.' },
  { title: 'Light and dark themes', body: 'Token-driven surfaces, navy sidebar, and indigo accents with persisted preference.' },
  { title: 'Buyer-ready docs', body: 'Installation, customization, component notes, and deployment instructions included.' },
]

const faqs = [
  { title: 'Is this a real backend product?', content: 'No. Nexora Admin is a frontend template. Data, authentication, and billing are simulated in the browser with mock data and LocalStorage.' },
  { title: 'Can I change branding?', content: 'Yes. Product name, logo mark, primary color, sidebar color, font, theme, and navigation live in centralized config files.' },
  { title: 'Does the purchase button charge a card?', content: 'No. The purchase button is a placeholder. No payment integration is included, and this page does not claim that a license has been purchased.' },
  { title: 'What stack does it use?', content: 'React, TypeScript, Vite, Tailwind CSS, React Router, Lucide, Recharts, React Hook Form, Zod, Zustand, and TanStack Table.' },
]

export function LandingPage() {
  return (
    <div className="min-h-svh bg-bg text-text">
      <header className="sticky top-0 z-20 border-b border-border bg-surface/90 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
          <Logo />
          <nav className="hidden items-center gap-6 text-sm text-muted md:flex">
            <a href="#features">Features</a>
            <a href="#preview">Preview</a>
            <a href="#pricing">Pricing</a>
            <a href="#faq">FAQ</a>
            <Link to="/docs">Docs</Link>
          </nav>
          <div className="flex items-center gap-2">
            <Link to="/login" className="inline-flex h-9 items-center rounded-md px-3.5 text-sm font-medium text-muted hover:bg-surface-2 hover:text-text">Live demo</Link>
            <a href="#pricing" className="inline-flex h-9 items-center rounded-md bg-primary px-3.5 text-sm font-medium text-white hover:bg-primary-hover">Purchase</a>
          </div>
        </div>
      </header>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-16 lg:grid-cols-2 lg:items-center">
        <div>
          <p className="text-sm font-medium text-primary">Commercial React admin template</p>
          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">{branding.productName}</h1>
          <p className="mt-4 max-w-xl text-base text-muted">
            A premium dashboard template for SaaS teams, startups, and agencies. Built with a Linear-like
            visual system, complete modules, and a reusable component library.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link to="/login" className="inline-flex h-11 items-center gap-2 rounded-md bg-primary px-4 text-sm font-medium text-white hover:bg-primary-hover">
              Open live demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#pricing" className="inline-flex h-11 items-center rounded-md border border-border bg-surface px-4 text-sm font-medium text-text hover:bg-surface-2">View pricing</a>
          </div>
          <p className="mt-4 text-xs text-muted">Demo login: {branding.demoEmail} / {branding.demoPassword}</p>
        </div>
        <DashboardMockup />
      </section>

      <section id="features" className="border-y border-border bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-semibold">Everything a commercial admin needs</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => (
              <Card key={feature.title}>
                <CardBody>
                  <h3 className="font-medium">{feature.title}</h3>
                  <p className="mt-2 text-sm text-muted">{feature.body}</p>
                </CardBody>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="preview" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold">Dashboard preview</h2>
        <p className="mt-2 text-sm text-muted">A working product UI, not a static screenshot pack.</p>
        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          <Card className="lg:col-span-2"><CardBody><DashboardMockup compact /></CardBody></Card>
          <div className="space-y-4">
            <Card><CardBody><p className="text-sm font-medium">Component library</p><p className="mt-2 text-sm text-muted">Buttons, tables, forms, overlays, and feedback states share one token system.</p></CardBody></Card>
            <Card><CardBody><p className="text-sm font-medium">Responsive layout</p><p className="mt-2 text-sm text-muted">The sidebar becomes a drawer, tables scroll, and forms stack on smaller screens.</p></CardBody></Card>
            <Card><CardBody className="flex items-center gap-2 text-sm"><Moon className="h-4 w-4" /> Light and dark themes included</CardBody></Card>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-surface py-16">
        <div className="mx-auto max-w-6xl px-4">
          <h2 className="text-2xl font-semibold">Tech stack</h2>
          <div className="mt-6 flex flex-wrap gap-2">
            {['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'React Router', 'Recharts', 'TanStack Table', 'Zustand'].map((item) => (
              <span key={item} className="rounded-full border border-border bg-bg px-3 py-1 text-sm">{item}</span>
            ))}
          </div>
        </div>
      </section>

      <section id="pricing" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-2xl font-semibold">Pricing</h2>
        <p className="mt-2 text-sm text-muted">Placeholder pricing for a commercial listing. Checkout is not connected.</p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Card>
            <CardBody>
              <p className="text-sm text-muted">Standard license</p>
              <p className="mt-2 text-3xl font-semibold">$99</p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                <li className="flex gap-2"><Check className="h-4 w-4 text-success" /> Single end product</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-success" /> Full source and docs</li>
              </ul>
              <Button className="mt-6 w-full" onClick={() => window.alert('Purchase is a placeholder. No payment integration is connected.')}>
                Purchase placeholder
              </Button>
            </CardBody>
          </Card>
          <Card>
            <CardBody>
              <p className="text-sm text-muted">Extended license</p>
              <p className="mt-2 text-3xl font-semibold">$149</p>
              <ul className="mt-4 space-y-2 text-sm text-muted">
                <li className="flex gap-2"><Check className="h-4 w-4 text-success" /> Client and commercial projects</li>
                <li className="flex gap-2"><Check className="h-4 w-4 text-success" /> Priority customization notes</li>
              </ul>
              <Button className="mt-6 w-full" variant="outline" onClick={() => window.alert('Purchase is a placeholder. No payment integration is connected.')}>
                Purchase placeholder
              </Button>
            </CardBody>
          </Card>
        </div>
      </section>

      <section id="faq" className="mx-auto max-w-3xl px-4 pb-16">
        <h2 className="mb-6 text-2xl font-semibold">FAQ</h2>
        <Accordion items={faqs} />
      </section>

      <footer className="border-t border-border bg-surface">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 {branding.productName}. Frontend template demo.</p>
          <div className="flex gap-4">
            <Link to="/docs">Documentation</Link>
            <Link to="/login">Live demo</Link>
          </div>
        </div>
      </footer>
    </div>
  )
}

function DashboardMockup({ compact = false }: { compact?: boolean }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-surface shadow-float">
      <div className="flex">
        <div className="hidden w-36 bg-sidebar p-3 sm:block">
          <div className="mb-4 h-6 w-20 rounded bg-white/10" />
          {Array.from({ length: compact ? 5 : 7 }).map((_, index) => (
            <div key={index} className="mb-2 h-6 rounded bg-white/5" />
          ))}
        </div>
        <div className="flex-1 p-4">
          <div className="mb-4 flex items-center justify-between">
            <div className="h-4 w-28 rounded bg-surface-2" />
            <div className="h-8 w-8 rounded-full bg-indigo-100" />
          </div>
          <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
            {[LayoutDashboard, Sparkles, Shield, Check].map((Icon, index) => (
              <div key={index} className="rounded-lg border border-border p-3">
                <Icon className="h-4 w-4 text-primary" />
                <div className="mt-3 h-3 w-16 rounded bg-surface-2" />
                <div className="mt-2 h-4 w-12 rounded bg-border" />
              </div>
            ))}
          </div>
          <div className="mt-3 h-28 rounded-lg border border-border bg-surface-2" />
        </div>
      </div>
    </div>
  )
}
