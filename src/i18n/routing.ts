import { defineRouting } from 'next-intl/routing'

import { currentSite } from './sites'

export const routing = defineRouting({
  locales: currentSite.locales as string[],
  defaultLocale: currentSite.defaultLocale,
  // Default locale has no prefix, so URLs match the live site exactly.
  localePrefix: 'as-needed',
  localeDetection: false,
})

export type Locale = (typeof routing.locales)[number]
