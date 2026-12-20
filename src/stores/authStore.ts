import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { branding } from '@/config/branding'

export interface SessionUser {
  name: string
  email: string
  role: string
}

interface AuthState {
  user: SessionUser | null
  remember: boolean
  login: (email: string, password: string, remember: boolean) => boolean
  register: (name: string, email: string, password: string) => boolean
  logout: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      remember: true,
      login: (email, password, remember) => {
        const valid =
          email.trim().toLowerCase() === branding.demoEmail && password === branding.demoPassword
        if (!valid) return false
        set({
          remember,
          user: { name: 'Ava Thompson', email: branding.demoEmail, role: 'Administrator' },
        })
        return true
      },
      register: (name, email) => {
        set({
          user: { name, email, role: 'Administrator' },
        })
        return true
      },
      logout: () => set({ user: null }),
    }),
    { name: 'nexora-auth' },
  ),
)
