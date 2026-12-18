import type { CollectionConfig } from 'payload'

import { tags } from '@/lib/cache-tags'
import { deviceTypes } from '@/lib/devices'

import { anyone, isStaff } from '../access'
import { revalidateCollection } from '../hooks/revalidate'

export const Reviews: CollectionConfig = {
  slug: 'reviews',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'rating', 'deviceType', 'source', 'featured', 'date'],
    group: 'Content',
  },
  // Public read powers the client-side "Load More" (GET /api/reviews).
  access: {
    read: anyone,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: revalidateCollection(() => [tags.reviews]),
  defaultSort: '-date',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true },
        {
          name: 'source',
          type: 'select',
          required: true,
          defaultValue: 'google',
          options: [
            { label: 'Google', value: 'google' },
            { label: 'Video testimonial', value: 'video' },
          ],
        },
      ],
    },
    { name: 'text', type: 'textarea', required: true },
    {
      type: 'row',
      fields: [
        { name: 'rating', type: 'number', required: true, min: 1, max: 5, defaultValue: 5 },
        {
          name: 'deviceType',
          type: 'select',
          options: deviceTypes.map((d) => ({ label: d.label, value: d.value })),
          admin: { description: 'Used to show this review on the matching service page.' },
        },
        { name: 'date', type: 'date', admin: { date: { pickerAppearance: 'dayOnly' } } },
      ],
    },
    {
      name: 'featured',
      type: 'checkbox',
      defaultValue: false,
      admin: { description: 'Featured reviews are shown first.' },
    },
    { name: 'avatar', type: 'upload', relationTo: 'media' },
    {
      name: 'headline',
      type: 'text',
      admin: {
        condition: (data) => data?.source === 'video',
        description: 'Quote shown under the video, e.g. “PITS recovered the files that meant everything to me.”',
      },
    },
    {
      name: 'videoUrl',
      type: 'text',
      admin: { condition: (data) => data?.source === 'video', description: 'YouTube URL' },
    },
  ],
}
