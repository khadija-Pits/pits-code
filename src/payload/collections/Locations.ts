import type { CollectionConfig } from 'payload'

import { tags } from '@/lib/cache-tags'

import { isStaff } from '../access'
import { revalidateCollection } from '../hooks/revalidate'

type LocationDoc = { slug?: string; parent?: number | string | { slug?: string } | null }

/** Expire this location, its previous slug, its parent state and the list. */
const locationHooks = revalidateCollection<LocationDoc>(async ({ doc, previousDoc, req }) => {
  let parentSlug: string | undefined
  const parent = doc.parent
  if (parent && typeof parent === 'object') parentSlug = parent.slug
  else if (parent) {
    const p = await req.payload.findByID({ collection: 'locations', id: parent, depth: 0, req })
    parentSlug = p?.slug
  }
  return [
    tags.locations,
    doc.slug && tags.location(doc.slug),
    previousDoc?.slug && previousDoc.slug !== doc.slug ? tags.location(previousDoc.slug) : null,
    parentSlug && tags.location(parentSlug),
  ]
})

export const Locations: CollectionConfig = {
  slug: 'locations',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'slug', 'parent'],
    listSearchableFields: ['name', 'slug'],
    group: 'Content',
  },
  access: {
    read: isStaff,
    create: isStaff,
    update: isStaff,
    delete: isStaff,
  },
  hooks: locationHooks,
  defaultSort: 'name',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'name', type: 'text', required: true, localized: true },
        {
          name: 'type',
          type: 'select',
          required: true,
          defaultValue: 'state',
          options: [
            { label: 'State', value: 'state' },
            { label: 'City', value: 'city' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'slug',
          type: 'text',
          required: true,
          unique: true,
          index: true,
          admin: {
            description:
              'URL segment. States: "new-york". Cities keep the live form: "data-recovery-manhattan".',
          },
        },
        {
          name: 'stateCode',
          type: 'text',
          maxLength: 2,
          admin: { condition: (data) => data?.type === 'state', description: 'e.g. CA' },
        },
        {
          name: 'parent',
          type: 'relationship',
          relationTo: 'locations',
          filterOptions: { type: { equals: 'state' } },
          admin: { condition: (data) => data?.type === 'city' },
          validate: (value: unknown, { data }: { data: { type?: string } }) =>
            data?.type === 'city' && !value ? 'A city needs its parent state.' : true,
        },
      ],
    },
    { name: 'intro', type: 'textarea', localized: true },
    { name: 'body', type: 'richText', localized: true },
    {
      name: 'phone',
      type: 'text',
      admin: { description: 'Local number. Falls back to the main number in Site Settings.' },
    },
    {
      name: 'offices',
      type: 'array',
      admin: { condition: (data) => data?.type === 'city' },
      fields: [
        { name: 'address', type: 'textarea', required: true },
        {
          type: 'row',
          fields: [
            { name: 'phone', type: 'text' },
            { name: 'hours', type: 'text', defaultValue: 'Monday – Friday: 9:00 AM – 6:00 PM' },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'lat', type: 'number' },
            { name: 'lng', type: 'number' },
          ],
        },
        { name: 'mapUrl', type: 'text' },
      ],
    },
    {
      name: 'nearbyCities',
      type: 'relationship',
      relationTo: 'locations',
      hasMany: true,
      filterOptions: { type: { equals: 'city' } },
    },
    {
      name: 'faqs',
      type: 'array',
      localized: true,
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    {
      name: 'seo',
      type: 'group',
      fields: [
        { name: 'title', type: 'text', localized: true },
        { name: 'description', type: 'textarea', localized: true },
        { name: 'noindex', type: 'checkbox', defaultValue: false },
      ],
    },
  ],
}
