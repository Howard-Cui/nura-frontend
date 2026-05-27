'use client'

import { useCallback } from 'react'
import { useTranslations } from 'next-intl'
import { toast } from 'sonner'
import { AppError } from '@/services/base'

export const useHandleError = () => {
  const t = useTranslations('Errors')

  return useCallback(
    (err: unknown) => {
      // In production, replace with an error monitoring
      // service such as Sentry or Bugsnag
      console.error(err)
      if (err instanceof AppError && err.display) {
        toast.error(err.message)
      } else {
        toast.error(t('generic'))
      }
    },
    [t]
  )
}
