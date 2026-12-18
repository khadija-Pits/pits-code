/**
 * DEV ONLY. Creates test logins and a few test leads so the admin can be
 * checked locally. Never run against production.
 *
 *   npm run dev:fixtures
 *
 * Logins come from .env.local: DEV_ADMIN_EMAIL / DEV_ADMIN_PASSWORD and
 * DEV_EDITOR_EMAIL / DEV_EDITOR_PASSWORD.
 */
import { getPayload } from 'payload'

import config from '../src/payload.config'

if (process.env.NEON_BRANCH === 'production') {
  throw new Error('dev-fixtures must not run against the production branch')
}

const payload = await getPayload({ config })
const context = { disableRevalidate: true }

const users = [
  {
    email: process.env.DEV_ADMIN_EMAIL,
    password: process.env.DEV_ADMIN_PASSWORD,
    name: 'Test Admin',
    role: 'admin' as const,
  },
  {
    email: process.env.DEV_EDITOR_EMAIL,
    password: process.env.DEV_EDITOR_PASSWORD,
    name: 'Test Editor',
    role: 'editor' as const,
  },
]

for (const { email, password, ...rest } of users) {
  if (!email || !password) throw new Error('Set DEV_*_EMAIL and DEV_*_PASSWORD in .env.local')
  const data = { ...rest, email, password }
  const existing = await payload.find({
    collection: 'users',
    where: { email: { equals: email } },
    limit: 1,
  })
  const doc = existing.docs[0]
  if (doc) {
    await payload.update({ collection: 'users', id: doc.id, data, context })
  } else {
    await payload.create({ collection: 'users', data, context })
  }
  payload.logger.info(`User ready: ${email} (${rest.role})`)
}

const leads = [
  {
    firstName: 'Test',
    lastName: 'Lead One',
    email: 'lead1@example.com',
    phone: '555-0101',
    device: 'hdd' as const,
    message: '[TEST] Clicking 2TB drive, not detected.',
    sourcePage: '/request-help/',
    status: 'new' as const,
  },
  {
    firstName: 'Test',
    lastName: 'Lead Two',
    email: 'lead2@example.com',
    phone: '555-0102',
    company: 'Example LLC',
    device: 'raid' as const,
    message: '[TEST] RAID 5 with two failed disks.',
    sourcePage: '/',
    status: 'contacted' as const,
  },
  {
    firstName: 'Test',
    lastName: 'Lead Three',
    email: 'lead3@example.com',
    phone: '555-0103',
    device: 'ssd' as const,
    message: '[TEST] Laptop SSD stopped booting.',
    sourcePage: '/services/hard-drive-recovery/',
    status: 'new' as const,
  },
]

for (const lead of leads) {
  const existing = await payload.find({
    collection: 'leads',
    where: { email: { equals: lead.email } },
    limit: 1,
  })
  if (!existing.docs[0]) await payload.create({ collection: 'leads', data: lead, context })
}
payload.logger.info(`Test leads ready (${leads.length})`)

process.exit(0)
