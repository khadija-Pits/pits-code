import type { SiteSetting } from '@/payload-types'

import { telHref } from '../phone'
import { absoluteUrl, siteName, siteUrl } from './site'

export const organizationId = `${siteUrl}/#organization`

/** Organization, rendered on every page. No AggregateRating, by design. */
export function organizationJsonLd(settings: SiteSetting) {
  const telephone = telHref(settings.phone).replace('tel:', '')
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': organizationId,
    name: siteName,
    url: `${siteUrl}/`,
    logo: absoluteUrl('/images/brand/pits-logo.svg'),
    telephone,
    ...(settings.email ? { email: settings.email } : {}),
    contactPoint: {
      '@type': 'ContactPoint',
      telephone,
      contactType: 'customer service',
      areaServed: 'US',
      availableLanguage: ['English'],
    },
    ...(settings.socials?.length ? { sameAs: settings.socials.map((s) => s.url) } : {}),
  }
}

/** FAQPage for pages that show an FAQ block. */
export function faqJsonLd(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.question,
      acceptedAnswer: { '@type': 'Answer', text: i.answer },
    })),
  }
}

/** BreadcrumbList from [name, path] pairs, starting after Home. */
export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  const items = [{ name: 'Home', path: '/' }, ...trail]
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absoluteUrl(c.path),
    })),
  }
}

/** WebSite entity for the home page. */
export function websiteJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: siteName,
    publisher: { '@id': organizationId },
  }
}

/** Service offered by the Organization (no ratings, by design). */
export function serviceJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': `${absoluteUrl(path)}#service`,
    name,
    serviceType: name,
    description,
    url: absoluteUrl(path),
    provider: { '@id': organizationId },
    areaServed: { '@type': 'Country', name: 'United States' },
  }
}

/** AboutPage entity whose subject is the Organization. */
export function aboutPageJsonLd({ name, description, path }: { name: string; description: string; path: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    '@id': `${absoluteUrl(path)}#webpage`,
    url: absoluteUrl(path),
    name,
    description,
    about: { '@id': organizationId },
    mainEntity: { '@id': organizationId },
  }
}
