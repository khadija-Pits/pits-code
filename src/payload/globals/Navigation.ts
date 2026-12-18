import type { GlobalConfig } from 'payload'

import { tags } from '@/lib/cache-tags'
import { navIconOptions } from '@/lib/nav-icons'

import { isStaff } from '../access'
import { linkFields } from '../fields/link'
import { revalidateGlobal } from '../hooks/revalidate'

const iconField = (description: string) => ({
  name: 'icon',
  type: 'select' as const,
  options: [...navIconOptions],
  admin: { description },
})

export const Navigation: GlobalConfig = {
  slug: 'navigation',
  admin: { group: 'Settings' },
  access: { read: isStaff, update: isStaff },
  hooks: { afterChange: [revalidateGlobal([tags.navigation])] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Header',
          fields: [
            {
              name: 'header',
              type: 'array',
              labels: { singular: 'Menu item', plural: 'Menu items' },
              fields: [
                ...linkFields(),
                {
                  name: 'columns',
                  type: 'array',
                  admin: { description: 'Add columns to turn this item into a mega menu.' },
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'heading', type: 'text', localized: true },
                        {
                          name: 'stack',
                          type: 'checkbox',
                          label: 'Show under the previous column',
                          admin: { description: 'e.g. "Partner With Us" under "Insights".' },
                        },
                      ],
                    },
                    {
                      name: 'links',
                      type: 'array',
                      fields: [...linkFields({ description: true }), iconField('Shown in a grey box left of the link.')],
                    },
                    {
                      name: 'footerLink',
                      type: 'group',
                      admin: { description: 'Optional "View all" link under the column.' },
                      fields: [
                        {
                          type: 'row',
                          fields: [
                            { name: 'label', type: 'text', localized: true },
                            { name: 'href', type: 'text' },
                          ],
                        },
                      ],
                    },
                  ],
                },
                {
                  name: 'promo',
                  type: 'group',
                  admin: {
                    description: 'Optional highlighted box on the right of the mega menu.',
                    condition: (_, siblingData) => Boolean(siblingData?.columns?.length),
                  },
                  fields: [
                    {
                      type: 'row',
                      fields: [
                        { name: 'heading', type: 'text', localized: true },
                        iconField('Red round icon above the heading.'),
                        {
                          name: 'theme',
                          type: 'select',
                          defaultValue: 'slate',
                          options: [
                            { label: 'Dark slate', value: 'slate' },
                            { label: 'Charcoal', value: 'charcoal' },
                          ],
                        },
                      ],
                    },
                    { name: 'text', type: 'textarea', localized: true },
                    {
                      name: 'bullets',
                      type: 'array',
                      fields: [{ name: 'text', type: 'text', required: true, localized: true }],
                    },
                    {
                      type: 'row',
                      fields: [
                        { name: 'ctaLabel', type: 'text', localized: true },
                        {
                          name: 'ctaType',
                          type: 'select',
                          defaultValue: 'link',
                          options: [
                            { label: 'Link', value: 'link' },
                            { label: 'Call (phone from Site Settings)', value: 'phone' },
                          ],
                        },
                        {
                          name: 'ctaHref',
                          type: 'text',
                          admin: { condition: (_, s) => s?.ctaType !== 'phone' },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Footer',
          fields: [
            {
              name: 'footerCtaHeading',
              type: 'text',
              localized: true,
              admin: { description: 'Red call band above the footer, e.g. "Facing Data Loss? Contact Us Immediately"' },
            },
            { name: 'footerAbout', type: 'textarea', localized: true },
            {
              name: 'footerColumns',
              type: 'array',
              fields: [
                { name: 'heading', type: 'text', required: true, localized: true },
                { name: 'links', type: 'array', fields: linkFields() },
              ],
            },
          ],
        },
      ],
    },
  ],
}
