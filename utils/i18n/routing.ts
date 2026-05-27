import { defineRouting } from 'next-intl/routing'

export const routing = defineRouting({
  locales: ['en'],
  defaultLocale: 'en',
  // Only prefix non-default locales (e.g. /zh), default stays at /
  localePrefix: 'as-needed',
})
