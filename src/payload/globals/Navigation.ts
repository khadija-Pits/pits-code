import type { GlobalConfig } from 'payload'

import { linkFields } from '../fields/link'

export const Navigation: GlobalConfig = {
  slug: 'navigation',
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
                    { name: 'heading', type: 'text', localized: true },
                    { name: 'links', type: 'array', fields: linkFields({ description: true }) },
                  ],
                },
              ],
            },
          ],
        },
        {
          label: 'Footer',
          fields: [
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
