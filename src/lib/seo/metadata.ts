import type { Metadata } from 'next'

import { absoluteUrl, siteName } from './site'

type PageMeta = {
  title: string
  description: string
  /** Path with trailing slash, e.g. "/about/". */
  path: string
  /** Use the title as-is (no " | PITS Data Recovery" suffix). */
  absoluteTitle?: boolean
  noindex?: boolean
}

/** Metadata for a public page: title, description, canonical and Open Graph. */
export function pageMetadata({ title, description, path, absoluteTitle, noindex }: PageMeta): Metadata {
  const url = absoluteUrl(path)
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', siteName, title, description, url, locale: 'en_US' },
    twitter: { card: 'summary_large_image', title, description },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
  }
}
