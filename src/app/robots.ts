import type { MetadataRoute } from 'next'

import { absoluteUrl } from '@/lib/seo/site'

/**
 * Crawling is blocked unless ALLOW_INDEXING=true, so dev, preview and demo
 * deployments never get indexed. Set it only on the live production domain.
 */
export default function robots(): MetadataRoute.Robots {
  if (process.env.ALLOW_INDEXING !== 'true') {
    return { rules: { userAgent: '*', disallow: '/' } }
  }
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/admin/', '/api/'] },
    sitemap: absoluteUrl('/sitemap.xml'),
  }
}
