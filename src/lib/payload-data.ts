import 'server-only'

import config from '@payload-config'
import { cacheLife, cacheTag } from 'next/cache'
import { getPayload } from 'payload'

/**
 * Build-time data from Payload. Every getter is cached forever ('max') and
 * tagged; Payload hooks call revalidateTag(...) with these tags so only the
 * affected static pages are regenerated after an edit in /admin.
 */
export const tags = {
  settings: 'settings',
  navigation: 'navigation',
  locations: 'locations',
  location: (slug: string) => `location:${slug}`,
  reviews: 'reviews',
} as const

const payload = () => getPayload({ config })

export async function getSiteSettings(locale: string) {
  'use cache'
  cacheLife('max')
  cacheTag(tags.settings)
  return (await payload()).findGlobal({ slug: 'site-settings', locale: locale as 'en', depth: 1 })
}

export async function getNavigation(locale: string) {
  'use cache'
  cacheLife('max')
  cacheTag(tags.navigation)
  return (await payload()).findGlobal({ slug: 'navigation', locale: locale as 'en', depth: 0 })
}

export async function getStates(locale: string) {
  'use cache'
  cacheLife('max')
  cacheTag(tags.locations)
  const res = await (await payload()).find({
    collection: 'locations',
    locale: locale as 'en',
    where: { type: { equals: 'state' } },
    sort: 'name',
    limit: 100,
    depth: 0,
    select: { name: true, slug: true, stateCode: true },
  })
  return res.docs
}

/** First page of reviews for SSG; "Load More" fetches later pages client-side. */
export async function getReviews(opts: { deviceTypes?: string[]; limit?: number } = {}) {
  'use cache'
  cacheLife('max')
  cacheTag(tags.reviews)
  const { deviceTypes, limit = 6 } = opts
  return (await payload()).find({
    collection: 'reviews',
    where: {
      source: { equals: 'google' },
      ...(deviceTypes?.length ? { deviceType: { in: deviceTypes } } : {}),
    },
    sort: ['-featured', '-date', '-createdAt'],
    limit,
    depth: 1,
  })
}

/** "888.611.0737" -> "tel:+18886110737" */
export function telHref(phone: string) {
  const digits = phone.replace(/\D/g, '')
  return `tel:+${digits.length === 10 ? `1${digits}` : digits}`
}
