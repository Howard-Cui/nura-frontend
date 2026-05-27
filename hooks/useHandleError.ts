'use client'

import { useCallback } from 'react'
import { useTranslations } from 'next-intl'
import { toast } from 'sonner'
import { AppError } from '@/services/base'
import { useUserState } from '@/state/useUserState'

export const useHandleError = () => {
  const t = useTranslations('Errors')
  const logout = useUserState((state) => state.logout)

  return useCallback(
    (err: unknown) => {
      // In production, replace with an error monitoring
      // service such as Sentry or Bugsnag
      console.error(err)
      if (err instanceof AppError && err.needLogout) {
        logout()
        toast.error(t('sessionExpired'))
      } else if (err instanceof AppError && err.display) {
        toast.error(err.message)
      } else {
        toast.error(t('generic'))
      }
    },
    [t, logout]
  )
}
