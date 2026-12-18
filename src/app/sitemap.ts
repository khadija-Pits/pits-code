import type { MetadataRoute } from 'next'

import { serviceSlugs } from '@/content/en/services'
import { absoluteUrl } from '@/lib/seo/site'

/**
 * Every public page we generate. Add a page here when it is built
 * (states and cities will come from Payload once their pages exist).
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const pages: { path: string; priority: number }[] = [
    { path: '/', priority: 1 },
    ...serviceSlugs.map((slug) => ({ path: `/services/${slug}/`, priority: 0.9 })),
    { path: '/locations/', priority: 0.8 },
    { path: '/about/', priority: 0.6 },
    { path: '/request-help/', priority: 0.7 },
  ]
  return pages.map(({ path, priority }) => ({ url: absoluteUrl(path), changeFrequency: 'weekly', priority }))
}
