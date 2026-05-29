import { jwtDecode } from 'jwt-decode'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'

type JwtPayload = {
  sub?: string
  email?: string
  exp?: number
}

type AuthState = {
  accessToken: string | null
  user: JwtPayload | null
  setAuth: (token: string) => void
  clearAuth: () => void
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      accessToken: null,
      user: null,
      setAuth: (token) => {
        try {
          const user = jwtDecode<JwtPayload>(token)
          set({ accessToken: token, user })
        } catch {
          set({ accessToken: token, user: null })
        }
      },
      clearAuth: () => set({ accessToken: null, user: null }),
    }),
    { name: 'auth-storage' },
  ),
)
