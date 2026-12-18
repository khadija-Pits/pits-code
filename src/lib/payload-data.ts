import 'server-only'

import config from '@payload-config'
import { cacheLife, cacheTag } from 'next/cache'
import { getPayload } from 'payload'

import { tags } from './cache-tags'

/**
 * Build-time data from Payload. Every getter is cached forever ('max') and
 * tagged (see ./cache-tags); Payload hooks expire those tags so only the
 * affected static pages are regenerated after an edit in /admin.
 */
export { tags }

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
    sort: ['-featured', '-date', 'createdAt'],
    limit,
    depth: 1,
  })
}

export { telHref } from './phone'
