/**
 * Seeds Site Settings, Navigation, Locations (51 states) and Reviews.
 * Idempotent: re-running updates existing rows instead of duplicating them.
 *
 *   npm run seed
 */
import { getPayload } from 'payload'

import config from '../src/payload.config'
import { navigation, reviews, siteSettings, states } from './seed-data'

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')

const payload = await getPayload({ config })
// Seeding is a bulk job: skip the on-demand revalidation hooks.
const context = { disableRevalidate: true }

await payload.updateGlobal({ slug: 'site-settings', data: siteSettings, context })
payload.logger.info('Site Settings seeded')

await payload.updateGlobal({ slug: 'navigation', data: navigation, context })
payload.logger.info('Navigation seeded')

let created = 0
let updated = 0
for (const [name, stateCode, slugOverride] of states) {
  const slug = slugOverride ?? slugify(name)
  const data = {
    name,
    slug,
    stateCode,
    type: 'state' as const,
    intro: `PITS Data Recovery provides professional hard drive, SSD and RAID data recovery services throughout ${name}.`,
  }
  const existing = await payload.find({
    collection: 'locations',
    where: { slug: { equals: slug } },
    limit: 1,
    depth: 0,
  })
  const doc = existing.docs[0]
  if (doc) {
    await payload.update({ collection: 'locations', id: doc.id, data, context })
    updated++
  } else {
    await payload.create({ collection: 'locations', data, context })
    created++
  }
}
payload.logger.info(`Locations: ${created} created, ${updated} updated`)

created = 0
updated = 0
for (const r of reviews) {
  const data = {
    name: r.name,
    text: r.text,
    rating: 5,
    source: 'google' as const,
    deviceType: r.deviceType ?? null,
    featured: r.featured ?? false,
  }
  const existing = await payload.find({
    collection: 'reviews',
    where: { name: { equals: r.name } },
    limit: 1,
    depth: 0,
  })
  const doc = existing.docs[0]
  if (doc) {
    await payload.update({ collection: 'reviews', id: doc.id, data, context })
    updated++
  } else {
    await payload.create({ collection: 'reviews', data, context })
    created++
  }
}
payload.logger.info(`Reviews: ${created} created, ${updated} updated`)

process.exit(0)
