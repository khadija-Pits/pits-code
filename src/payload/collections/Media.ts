import type { CollectionConfig } from 'payload'

import { tags } from '@/lib/cache-tags'

import { anyone, isStaff } from '../access'
import { revalidateCollection } from '../hooks/revalidate'

export const Media: CollectionConfig = {
  slug: 'media',
  access: {
    read: anyone,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  admin: {
    useAsTitle: 'alt',
    group: 'Content',
  },
  hooks: revalidateCollection(() => [tags.media, tags.reviews]),
  fields: [
    {
      name: 'alt',
      type: 'text',
      required: true,
      admin: { description: 'Describe the image for screen readers and SEO.' },
    },
  ],
  upload: {
    // Local disk in dev. Switch to an S3-compatible adapter before deploying.
    staticDir: 'media',
    mimeTypes: ['image/*'],
    focalPoint: true,
    imageSizes: [
      { name: 'thumb', width: 160, height: 160, position: 'centre' },
      { name: 'card', width: 768 },
      { name: 'hero', width: 1600 },
    ],
    formatOptions: { format: 'webp', options: { quality: 80 } },
  },
}
