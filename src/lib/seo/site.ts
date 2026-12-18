export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? 'https://www.pitsdatarecovery.com').replace(/\/$/, '')

export const siteName = 'PITS Data Recovery'

export const absoluteUrl = (path = '/') => `${siteUrl}${path.startsWith('/') ? path : `/${path}`}`
