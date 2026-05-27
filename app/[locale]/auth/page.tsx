import { AuthForm } from '@/components/auth/auth-form'

const AuthPage = () => (
  <div className={pageClass}>
    <AuthForm />
  </div>
)

export default AuthPage

const pageClass = `
  flex min-h-screen items-center justify-center
  bg-zinc-50 px-4 dark:bg-zinc-950
`
