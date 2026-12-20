import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { branding } from '@/config/branding'
import type { ThemeMode } from '@/types'

interface ThemeState {
  mode: ThemeMode
  setMode: (mode: ThemeMode) => void
}

function resolveDark(mode: ThemeMode) {
  if (mode === 'system') {
    return window.matchMedia('(prefers-color-scheme: dark)').matches
  }
  return mode === 'dark'
}

export function applyTheme(mode: ThemeMode) {
  document.documentElement.classList.toggle('dark', resolveDark(mode))
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: branding.defaultTheme,
      setMode: (mode) => {
        applyTheme(mode)
        set({ mode })
      },
    }),
    { name: 'nexora-theme' },
  ),
)
