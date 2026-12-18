import { getTranslations } from 'next-intl/server'

import { JsonLd } from '@/components/seo/JsonLd'
import { BlogCards } from '@/components/sections/BlogCards'
import { Breadcrumbs } from '@/components/sections/Breadcrumbs'
import { Certifications } from '@/components/sections/Certifications'
import { CtaWithForm } from '@/components/sections/CtaWithForm'
import { DashboardPromo } from '@/components/sections/DashboardPromo'
import { Faq } from '@/components/sections/Faq'
import { FeatureGrid } from '@/components/sections/FeatureGrid'
import { Hero } from '@/components/sections/Hero'
import { ProcessSteps } from '@/components/sections/ProcessSteps'
import { RequestHelpBlock } from '@/components/sections/RequestHelpBlock'
import { Reviews } from '@/components/sections/Reviews'
import { Stories } from '@/components/sections/Stories'
import {
  blogIntro,
  contactLink,
  dashboardPromo,
  heroShared,
  processSteps,
  startHere,
  stories,
  storiesIntro,
  whyChooseUs,
} from '@/content/shared'
import type { ServiceCopy } from '@/content/types'
import { getSiteSettings } from '@/lib/payload-data'
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '@/lib/seo/jsonld'

import { BrandLogos } from './BrandLogos'
import { CleanroomVideo } from './CleanroomVideo'
import { FailureCards } from './FailureCards'
import { SplitIntro } from './SplitIntro'
import { TypeCards } from './TypeCards'

/** Renders any service page from its ServiceCopy, in the live site's section order. */
export async function ServiceTemplate({ service, locale }: { service: ServiceCopy; locale: string }) {
  const [settings, t] = await Promise.all([
    getSiteSettings(locale),
    getTranslations({ locale, namespace: 'breadcrumbs' }),
  ])
  const path = `/services/${service.slug}/`
  const faqItems = service.faq.items.map((i) => ({ ...i, answer: i.answer.replaceAll('{phone}', settings.phone) }))

  return (
    <>
      <Hero
        {...service.hero}
        {...heroShared}
        phone={settings.phone}
        breadcrumbs={
          <Breadcrumbs
            invert
            items={[
              { name: t('home'), href: '/' },
              { name: service.name, href: path },
            ]}
          />
        }
      />
      <Certifications />
      <SplitIntro {...service.intro} />
      {service.brands ? <BrandLogos {...service.brands} phone={settings.phone} contact={contactLink} /> : null}
      {service.types ? <TypeCards {...service.types} /> : null}
      {service.failures ? <FailureCards {...service.failures} /> : null}
      {service.cleanroom ? <CleanroomVideo {...service.cleanroom} /> : null}
      <FeatureGrid {...whyChooseUs} />
      <CtaWithForm {...startHere} />
      <ProcessSteps heading="Our Data Recovery Process" steps={processSteps} phone={settings.phone} contact={contactLink} />
      <DashboardPromo {...dashboardPromo} portalUrl={settings.portalUrl} />
      <BlogCards {...blogIntro} posts={service.blog.posts} />
      <Stories {...storiesIntro} stories={stories} />
      <Reviews locale={locale} deviceTypes={service.reviewDevices} />
      <Faq heading={service.faq.heading} items={faqItems} />
      <RequestHelpBlock formTitle={startHere.form.title} formSubtitle={startHere.form.subtitle} />
      <JsonLd
        data={[
          serviceJsonLd({ name: service.name, description: service.meta.description, path }),
          breadcrumbJsonLd([{ name: service.name, path }]),
          faqJsonLd(faqItems),
        ]}
      />
    </>
  )
}
