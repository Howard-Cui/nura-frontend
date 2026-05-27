'use client'

import { useCallback, useMemo, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useTranslations } from 'next-intl'
import { login, signUp } from '@/services/auth'
import { useHandleError } from '@/hooks/useHandleError'
import { useUserState } from '@/state/useUserState'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Button } from '@/components/shadcn/button'
import { Input } from '@/components/shadcn/input'
import { Label } from '@/components/shadcn/label'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/shadcn/card'

type Mode = 'login' | 'signup'

type FormValues = {
  username: string
  password: string
  confirmPassword?: string
}

const FieldError = ({ message }: { message?: string }) =>
  message ? <p className={errorPClass}>{message}</p> : null

export function AuthForm() {
  const t = useTranslations('AuthPage')
  const router = useRouter()
  const handleError = useHandleError()
  const setUser = useUserState((state) => state.setUser)
  const [mode, setMode] = useState<Mode>('login')

  const isLogin = useMemo(() => mode === 'login', [mode])
  const modeKey = useMemo(() => (isLogin ? 'login' : 'signup'), [isLogin])

  const schema = useMemo(
    () =>
      z
        .object({
          username: z.string().min(1, t('errors.usernameRequired')),
          password: z.string().min(1, t('errors.passwordRequired')),
          confirmPassword: z.string().optional(),
        })
        .refine((data) => isLogin || !!data.confirmPassword, {
          message: t('errors.confirmPasswordRequired'),
          path: ['confirmPassword'],
        })
        .refine((data) => isLogin || data.password === data.confirmPassword, {
          message: t('errors.passwordMismatch'),
          path: ['confirmPassword'],
        }),
    [isLogin, t]
  )

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<FormValues>({ resolver: zodResolver(schema) })

  const switchMode = useCallback(() => {
    setMode(isLogin ? 'signup' : 'login')
    reset()
  }, [isLogin, reset])

  const onSubmit = useCallback(
    async (data: FormValues) => {
      try {
        const callback = isLogin ? login : signUp
        const result = await callback({
          username: data.username,
          password: data.password,
        })
        setUser(result.user)
        router.push('/')
      } catch (err) {
        handleError(err)
      }
    },
    [isLogin, handleError, setUser, router]
  )

  return (
    <Card className="w-full max-w-sm shadow-lg">
      <CardHeader className="flex flex-col gap-1 pb-4">
        <CardTitle className={cardTitleClass}>
          {t(`${modeKey}.title`)}
        </CardTitle>
        <CardDescription className={cardDescClass}>
          {t(`${modeKey}.description`)}
        </CardDescription>
      </CardHeader>

      <form onSubmit={handleSubmit(onSubmit)}>
        <CardContent className="flex flex-col gap-4">
          <div className="flex flex-col gap-2">
            <Label htmlFor="username">{t('fields.username')}</Label>
            <Input
              id="username"
              type="text"
              placeholder={t('fields.usernamePlaceholder')}
              autoComplete="username"
              {...register('username')}
            />
            <FieldError message={errors.username?.message} />
          </div>

          <div className="flex flex-col gap-2">
            <Label htmlFor="password">{t('fields.password')}</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              autoComplete={isLogin ? 'current-password' : 'new-password'}
              {...register('password')}
            />
            <FieldError message={errors.password?.message} />
          </div>

          {!isLogin && (
            <div className="flex flex-col gap-2">
              <Label htmlFor="confirm-password">
                {t('fields.confirmPassword')}
              </Label>
              <Input
                id="confirm-password"
                type="password"
                placeholder="••••••••"
                autoComplete="new-password"
                {...register('confirmPassword')}
              />
              <FieldError message={errors.confirmPassword?.message} />
            </div>
          )}
        </CardContent>

        <CardFooter className="flex flex-col gap-3 border-none bg-transparent">
          <Button
            type="submit"
            className="w-full"
          >
            {t(`${modeKey}.submitButton`)}
          </Button>

          <p className="text-sm text-zinc-500 dark:text-zinc-400">
            {t(`${modeKey}.switchPrompt`)}{' '}
            <button
              type="button"
              onClick={switchMode}
              className={switchLinkClass}
            >
              {t(`${modeKey}.switchLink`)}
            </button>
          </p>
        </CardFooter>
      </form>
    </Card>
  )
}

const cardTitleClass = `
  text-center text-2xl font-semibold tracking-tight
`

const cardDescClass = `text-center`

const errorPClass = `text-sm text-red-500`

const switchLinkClass = `
  font-medium text-zinc-900
  underline-offset-4 hover:underline
  dark:text-zinc-50
`
