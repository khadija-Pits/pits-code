/**
 * Cache tags shared by the data getters (src/lib/payload-data.ts) and the
 * Payload revalidation hooks. Kept free of imports so Payload config can use it.
 */
export const tags = {
  settings: 'settings',
  navigation: 'navigation',
  locations: 'locations',
  location: (slug: string) => `location:${slug}`,
  reviews: 'reviews',
  media: 'media',
} as const
