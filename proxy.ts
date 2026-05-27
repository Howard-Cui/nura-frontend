import createMiddleware from 'next-intl/middleware'
import { routing } from '@/utils/i18n/routing'

export const proxy = createMiddleware(routing)

export const config = {
  matcher: [
    // Skip Next.js internals and static files
    // eslint-disable-next-line max-len
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}
