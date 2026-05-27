'use client'

import { useEffect } from 'react'
import { usePathname, useRouter } from 'next/navigation'
import { useUserState } from '@/state/useUserState'
import { useHandleError } from '@/hooks/useHandleError'
import { getMe } from '@/services/auth'

const PUBLIC_PATHS = ['/auth']

export function AuthGuard({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const user = useUserState((state) => state.user)
  const hydrated = useUserState((state) => state.hydrated)
  const setUser = useUserState((state) => state.setUser)
  const clearUser = useUserState((state) => state.clearUser)
  const handleError = useHandleError()

  const isPublic = PUBLIC_PATHS.includes(pathname)

  useEffect(() => {
    if (!hydrated) return

    const check = async () => {
      if (isPublic) return

      if (!user) {
        router.replace('/auth')
        return
      }

      try {
        const freshUser = await getMe()
        setUser(freshUser)
      } catch (err) {
        handleError(err)
        clearUser()
        router.replace('/auth')
      }
    }

    check()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hydrated])

  if (!hydrated) return null
  if (!isPublic && !user) return null

  return <>{children}</>
}
