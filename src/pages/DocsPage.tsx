import { Link } from 'react-router-dom'
import { Logo } from '@/components/layout/Logo'
import { Card, CardBody } from '@/components/ui/Card'

const sections = [
  { title: 'Installation', body: 'Run npm install, then npm run dev. Production builds use npm run build and npm run preview.' },
  { title: 'Customization', body: 'Edit src/config/branding.ts for name, colors, font, and demo credentials. Navigation lives in src/config/navigation.ts.' },
  { title: 'Components', body: 'Reusable primitives live in src/components/ui. Import from the barrel file or individual modules.' },
  { title: 'Data', body: 'Mock records live in src/data/mock.ts. Runtime edits persist in LocalStorage through Zustand.' },
  { title: 'Authentication', body: 'Login is a frontend demo. Use the documented demo credentials. No server session is created.' },
]

export function DocsPage() {
  return (
    <div className="min-h-svh bg-bg">
      <header className="border-b border-border bg-surface">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4">
          <Logo />
          <Link to="/" className="text-sm text-primary">Back to product site</Link>
        </div>
      </header>
      <main className="mx-auto max-w-4xl space-y-4 px-4 py-10">
        <h1 className="text-2xl font-semibold">Documentation</h1>
        <p className="text-sm text-muted">Buyer notes for installing, customizing, and shipping Nexora Admin.</p>
        {sections.map((section) => (
          <Card key={section.title}>
            <CardBody>
              <h2 className="font-medium">{section.title}</h2>
              <p className="mt-2 text-sm text-muted">{section.body}</p>
            </CardBody>
          </Card>
        ))}
      </main>
    </div>
  )
}
