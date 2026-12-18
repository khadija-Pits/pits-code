import type { Field } from 'payload'

/**
 * A menu link. `href` may be left empty: the item then renders as plain text,
 * which is how we show pages that are not built yet.
 */
export const linkFields = (opts: { description?: boolean } = {}): Field[] => [
  {
    type: 'row',
    fields: [
      { name: 'label', type: 'text', required: true, localized: true },
      {
        name: 'href',
        type: 'text',
        admin: { description: 'Path like /about/ or a full URL. Leave empty for no link.' },
      },
    ],
  },
  ...(opts.description
    ? [{ name: 'description', type: 'text', localized: true } satisfies Field]
    : []),
]
