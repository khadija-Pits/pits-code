import type { Metadata } from 'next'
import { setRequestLocale } from 'next-intl/server'

import { JsonLd } from '@/components/seo/JsonLd'
import { BlogCards } from '@/components/sections/BlogCards'
import { Certifications } from '@/components/sections/Certifications'
import { CtaWithForm } from '@/components/sections/CtaWithForm'
import { DashboardPromo } from '@/components/sections/DashboardPromo'
import { Faq } from '@/components/sections/Faq'
import { FeatureGrid } from '@/components/sections/FeatureGrid'
import { Hero } from '@/components/sections/Hero'
import { ProcessSteps } from '@/components/sections/ProcessSteps'
import { RequestHelpBlock } from '@/components/sections/RequestHelpBlock'
import { Reviews } from '@/components/sections/Reviews'
import { ServiceCards } from '@/components/sections/ServiceCards'
import { Stories } from '@/components/sections/Stories'
import { home } from '@/content/en/home'
import { processSteps, stories, storiesIntro } from '@/content/shared'
import { getSiteSettings } from '@/lib/payload-data'
import { faqJsonLd, websiteJsonLd } from '@/lib/seo/jsonld'
import { pageMetadata } from '@/lib/seo/metadata'

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ ...home.meta, path: '/', absoluteTitle: true })
}

export default async function HomePage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const settings = await getSiteSettings(locale)

  return (
    <>
      <Hero {...home.hero} phone={settings.phone} />
      <Certifications />
      <ServiceCards {...home.services} />
      <FeatureGrid {...home.whyUs} />
      <Stories {...storiesIntro} stories={stories} />
      <Reviews locale={locale} />
      <CtaWithForm {...home.startHere} />
      <ProcessSteps heading={home.process.heading} steps={processSteps} phone={settings.phone} contact={home.process.contact} />
      <DashboardPromo {...home.dashboard} portalUrl={settings.portalUrl} />
      <BlogCards {...home.blog} />
      <Faq {...home.faq} />
      <RequestHelpBlock formTitle={home.startHere.form.title} formSubtitle={home.startHere.form.subtitle} />
      <JsonLd data={[websiteJsonLd(), faqJsonLd(home.faq.items)]} />
    </>
  )
}
