import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/models/user'

type UserState = {
  user: User | null
  hydrated: boolean
  setUser: (user: User) => void
  clearUser: () => void
  logout: () => void
  setHydrated: (value: boolean) => void
}

export const useUserState = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      hydrated: false,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
      logout: () => {
        localStorage.removeItem('accessToken')
        localStorage.removeItem('refreshToken')
        set({ user: null })
      },
      setHydrated: (value) => set({ hydrated: value }),
    }),
    {
      name: 'user',
      partialize: (state) => ({ user: state.user }),
      onRehydrateStorage: () => (state) => {
        state?.setHydrated(true)
      },
    }
  )
)
