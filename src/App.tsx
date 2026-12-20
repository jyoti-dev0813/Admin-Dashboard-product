import { useEffect } from 'react'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import { ToastViewport } from '@/components/ui/Toast'
import { applyBranding } from '@/config/branding'
import { routes } from '@/config/routes'
import { applyTheme, useThemeStore } from '@/stores/themeStore'

const router = createBrowserRouter(routes)

export default function App() {
  const mode = useThemeStore((state) => state.mode)

  useEffect(() => {
    applyBranding()
    applyTheme(mode)
  }, [mode])

  return (
    <>
      <RouterProvider router={router} />
      <ToastViewport />
    </>
  )
}
