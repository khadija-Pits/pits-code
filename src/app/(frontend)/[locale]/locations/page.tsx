import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { StateGrid } from '@/components/locations/StateGrid'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumbs } from '@/components/sections/Breadcrumbs'
import { Certifications } from '@/components/sections/Certifications'
import { CtaWithForm } from '@/components/sections/CtaWithForm'
import { Hero } from '@/components/sections/Hero'
import { RequestHelpBlock } from '@/components/sections/RequestHelpBlock'
import { locationsPage, stateHref } from '@/content/en/locations'
import { heroShared, startHere } from '@/content/shared'
import { getSiteSettings, getStates } from '@/lib/payload-data'
import { breadcrumbJsonLd } from '@/lib/seo/jsonld'
import { pageMetadata } from '@/lib/seo/metadata'

type Props = { params: Promise<{ locale: string }> }

const PATH = '/locations/'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ ...locationsPage.meta, path: PATH, absoluteTitle: true })
}

export default async function LocationsPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const [settings, states, t] = await Promise.all([
    getSiteSettings(locale),
    getStates(locale),
    getTranslations({ locale, namespace: 'breadcrumbs' }),
  ])

  return (
    <>
      <Hero
        {...locationsPage.hero}
        {...heroShared}
        phone={settings.phone}
        breadcrumbs={
          <Breadcrumbs
            invert
            items={[
              { name: t('home'), href: '/' },
              { name: locationsPage.name, href: PATH },
            ]}
          />
        }
      />
      <Certifications />
      <StateGrid
        heading={locationsPage.states.heading}
        states={states.map((s) => ({ name: s.name, code: s.stateCode, href: stateHref(s.slug) }))}
      />
      <CtaWithForm {...startHere} />
      <RequestHelpBlock formTitle={startHere.form.title} formSubtitle={startHere.form.subtitle} />
      <JsonLd data={[breadcrumbJsonLd([{ name: locationsPage.name, path: PATH }])]} />
    </>
  )
}
