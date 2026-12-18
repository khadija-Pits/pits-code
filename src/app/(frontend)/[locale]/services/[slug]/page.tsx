import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'
import { notFound } from 'next/navigation'

import { ServiceTemplate } from '@/components/service/ServiceTemplate'
import { serviceSlugs, services } from '@/content/en/services'
import { pageMetadata } from '@/lib/seo/metadata'

type Props = { params: Promise<{ locale: string; slug: string }> }

/** One static page per service data file. Any other slug renders notFound() (Cache Components has no dynamicParams). */
export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const service = services[slug]
  if (!service) return {}
  return pageMetadata({ ...service.meta, path: `/services/${slug}/`, absoluteTitle: true })
}

export default async function ServicePage({ params }: Props) {
  const { locale, slug } = await params
  setRequestLocale(locale)
  const service = services[slug]
  if (!service) notFound()
  return <ServiceTemplate service={service} locale={locale} />
}
