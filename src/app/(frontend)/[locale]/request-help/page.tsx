import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { RequestHelpHero } from '@/components/request-help/RequestHelpHero'
import { WhyChooseCompact } from '@/components/request-help/WhyChooseCompact'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumbs } from '@/components/sections/Breadcrumbs'
import { Reviews } from '@/components/sections/Reviews'
import { requestHelp } from '@/content/en/request-help'
import { getSiteSettings } from '@/lib/payload-data'
import { breadcrumbJsonLd } from '@/lib/seo/jsonld'
import { pageMetadata } from '@/lib/seo/metadata'

type Props = { params: Promise<{ locale: string }> }

const PATH = '/request-help/'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ ...requestHelp.meta, path: PATH, absoluteTitle: true })
}

export default async function RequestHelpPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const [settings, t] = await Promise.all([getSiteSettings(locale), getTranslations({ locale, namespace: 'breadcrumbs' })])

  return (
    <>
      <RequestHelpHero
        {...requestHelp.hero}
        phone={settings.phone}
        breadcrumbs={
          <Breadcrumbs
            items={[
              { name: t('home'), href: '/' },
              { name: requestHelp.name, href: PATH },
            ]}
          />
        }
      />
      <WhyChooseCompact {...requestHelp.whyUs} />
      <div className="bg-surface">
        <Reviews locale={locale} heading={requestHelp.reviews.heading} intro={requestHelp.reviews.intro} />
      </div>
      <JsonLd data={[breadcrumbJsonLd([{ name: requestHelp.name, path: PATH }])]} />
    </>
  )
}
