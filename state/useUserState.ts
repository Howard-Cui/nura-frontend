import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { User } from '@/models/auth'

type UserState = {
  user: User | null
  setUser: (user: User) => void
  clearUser: () => void
}

export const useUserState = create<UserState>()(
  persist(
    (set) => ({
      user: null,
      setUser: (user) => set({ user }),
      clearUser: () => set({ user: null }),
    }),
    { name: 'user' }
  )
)
