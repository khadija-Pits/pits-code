import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { routing } from './i18n/routing'
import { Leads } from './payload/collections/Leads'
import { Locations } from './payload/collections/Locations'
import { Media } from './payload/collections/Media'
import { Reviews } from './payload/collections/Reviews'
import { Users } from './payload/collections/Users'
import { Navigation } from './payload/globals/Navigation'
import { SiteSettings } from './payload/globals/SiteSettings'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: {
      titleSuffix: ' – PITS Admin',
      icons: [{ rel: 'icon', type: 'image/svg+xml', url: '/favicon.svg' }],
    },
    components: {
      graphics: {
        Logo: '@/payload/admin/Logo#Logo',
        Icon: '@/payload/admin/Icon#Icon',
      },
      beforeLogin: ['@/payload/admin/BeforeLogin#BeforeLogin'],
      beforeDashboard: ['@/payload/admin/LeadsDashboard#LeadsDashboard'],
    },
  },
  collections: [Leads, Reviews, Locations, Media, Users],
  globals: [SiteSettings, Navigation],
  localization: {
    locales: [...routing.locales],
    defaultLocale: routing.defaultLocale,
    fallback: true,
  },
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      // Neon URLs use sslmode=require; make the (already enforced) full verification explicit.
      connectionString: (process.env.DATABASE_URL || '').replace(
        'sslmode=require',
        'sslmode=verify-full',
      ),
    },
    // Schema changes go through migrations (npm run migrate:create / migrate).
    push: false,
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  telemetry: false,
})
