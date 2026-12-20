export const branding = {
  productName: 'Nexora Admin',
  shortName: 'Nexora',
  tagline: 'The operating system for modern SaaS teams',
  logoText: 'N',
  primaryColor: '#4F46E5',
  primaryHover: '#4338CA',
  accentColor: '#7C3AED',
  sidebarColor: '#0B1220',
  fontFamily: 'Inter',
  defaultTheme: 'light' as 'light' | 'dark' | 'system',
  supportEmail: 'hello@nexora.example',
  demoEmail: 'zara.a@example.net',
  demoPassword: 'NexoraDemo1!',
}

export function applyBranding() {
  const root = document.documentElement
  root.style.setProperty('--brand-primary', branding.primaryColor)
  root.style.setProperty('--brand-primary-hover', branding.primaryHover)
  root.style.setProperty('--brand-accent', branding.accentColor)
  root.style.setProperty('--sidebar-bg', branding.sidebarColor)
  root.style.setProperty('--brand-font', branding.fontFamily)
  document.title = branding.productName
}
