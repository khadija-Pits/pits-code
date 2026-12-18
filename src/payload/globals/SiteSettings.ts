import type { GlobalConfig } from 'payload'

import { tags } from '@/lib/cache-tags'

import { isAdmin, isStaff } from '../access'
import { revalidateGlobal } from '../hooks/revalidate'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site Settings',
  admin: { group: 'Settings' },
  // Editors can view, only admins can change (the phone number is on every page).
  access: { read: isStaff, update: isAdmin },
  hooks: { afterChange: [revalidateGlobal([tags.settings])] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Contact',
          fields: [
            {
              type: 'row',
              fields: [
                {
                  name: 'phone',
                  type: 'text',
                  required: true,
                  admin: {
                    description: 'Shown in the header, footer and every call button, e.g. 888.611.0737',
                  },
                },
                { name: 'email', type: 'email' },
              ],
            },
            {
              name: 'portalUrl',
              type: 'text',
              label: 'Customer portal URL (Sign in)',
            },
            {
              name: 'offices',
              type: 'array',
              admin: { description: 'International labs shown in the footer bar.' },
              fields: [
                {
                  type: 'row',
                  fields: [
                    { name: 'label', type: 'text', required: true },
                    { name: 'url', type: 'text' },
                  ],
                },
                { name: 'address', type: 'textarea' },
                { name: 'phone', type: 'text' },
              ],
            },
            {
              name: 'socials',
              type: 'array',
              fields: [
                {
                  type: 'row',
                  fields: [
                    {
                      name: 'platform',
                      type: 'select',
                      required: true,
                      options: ['facebook', 'x', 'linkedin', 'youtube', 'instagram'].map((p) => ({
                        label: p,
                        value: p,
                      })),
                    },
                    { name: 'url', type: 'text', required: true },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Reviews',
          fields: [
            {
              type: 'row',
              fields: [
                { name: 'reviewRating', type: 'number', min: 0, max: 5, defaultValue: 4.9 },
                {
                  name: 'reviewCount',
                  type: 'number',
                  defaultValue: 6900,
                  admin: { description: 'Shown as "6900+".' },
                },
              ],
            },
          ],
        },
      ],
    },
  ],
}
