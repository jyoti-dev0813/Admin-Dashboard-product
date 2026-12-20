import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/App'
import { applyBranding } from '@/config/branding'
import { applyTheme, useThemeStore } from '@/stores/themeStore'
import './index.css'

applyBranding()
applyTheme(useThemeStore.getState().mode)

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
