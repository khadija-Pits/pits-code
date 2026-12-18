/**
 * One codebase, several country sites. Each deployment picks its site with the
 * SITE_ID env var. Only `com` is enabled today; the others are placeholders so
 * the shape is settled before we add them.
 */
export type SiteId = 'com' | 'co.uk' | 'ca' | 'de' | 'az'

export type SiteConfig = {
  id: SiteId
  domain: string
  locales: readonly string[]
  defaultLocale: string
  enabled: boolean
}

export const sites: Record<SiteId, SiteConfig> = {
  com: { id: 'com', domain: 'www.pitsdatarecovery.com', locales: ['en'], defaultLocale: 'en', enabled: true },
  'co.uk': { id: 'co.uk', domain: 'www.pitsdatarecovery.co.uk', locales: ['en'], defaultLocale: 'en', enabled: false },
  ca: { id: 'ca', domain: 'www.pitsdatarecovery.ca', locales: ['en'], defaultLocale: 'en', enabled: false },
  de: { id: 'de', domain: 'www.pitsdatenrettung.de', locales: ['de'], defaultLocale: 'de', enabled: false },
  az: { id: 'az', domain: 'www.pitsdatarecovery.az', locales: ['az'], defaultLocale: 'az', enabled: false },
}

const siteId = (process.env.SITE_ID ?? 'com') as SiteId

export const currentSite: SiteConfig = sites[siteId] ?? sites.com
