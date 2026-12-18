import type { Metadata } from 'next'
import { getTranslations, setRequestLocale } from 'next-intl/server'

import { Expertise } from '@/components/about/Expertise'
import { LegitSection } from '@/components/about/LegitSection'
import { NearYou } from '@/components/about/NearYou'
import { VideoIntro } from '@/components/about/VideoIntro'
import { JsonLd } from '@/components/seo/JsonLd'
import { Breadcrumbs } from '@/components/sections/Breadcrumbs'
import { Faq } from '@/components/sections/Faq'
import { Hero } from '@/components/sections/Hero'
import { ProcessSteps } from '@/components/sections/ProcessSteps'
import { RequestHelpBlock } from '@/components/sections/RequestHelpBlock'
import { Stories } from '@/components/sections/Stories'
import { SplitIntro } from '@/components/service/SplitIntro'
import { about } from '@/content/en/about'
import { contactLink, heroShared, processSteps, startHere, stories } from '@/content/shared'
import { getSiteSettings } from '@/lib/payload-data'
import { aboutPageJsonLd, breadcrumbJsonLd, faqJsonLd } from '@/lib/seo/jsonld'
import { pageMetadata } from '@/lib/seo/metadata'

type Props = { params: Promise<{ locale: string }> }

const PATH = '/about/'

export async function generateMetadata(): Promise<Metadata> {
  return pageMetadata({ ...about.meta, path: PATH, absoluteTitle: true })
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params
  setRequestLocale(locale)
  const [settings, t] = await Promise.all([getSiteSettings(locale), getTranslations({ locale, namespace: 'breadcrumbs' })])

  return (
    <>
      <Hero
        {...about.hero}
        {...heroShared}
        phone={settings.phone}
        breadcrumbs={
          <Breadcrumbs
            invert
            items={[
              { name: t('home'), href: '/' },
              { name: about.name, href: PATH },
            ]}
          />
        }
      />
      <VideoIntro {...about.whoWeAre} />
      <SplitIntro
        {...about.approach}
        id="approach-heading"
        className="bg-surface"
        actions={{ phone: settings.phone, contact: contactLink }}
      />
      <ProcessSteps heading="Our Data Recovery Process" steps={processSteps} phone={settings.phone} contact={contactLink} />
      <Expertise {...about.expertise} />
      <LegitSection {...about.legit} />
      <Stories heading={about.stories.heading} subheading={about.stories.text} stories={stories} />
      <NearYou {...about.nearYou} />
      <Faq {...about.faq} />
      <RequestHelpBlock formTitle={startHere.form.title} formSubtitle={startHere.form.subtitle} />
      <JsonLd
        data={[
          aboutPageJsonLd({ name: about.meta.title, description: about.meta.description, path: PATH }),
          breadcrumbJsonLd([{ name: about.name, path: PATH }]),
          faqJsonLd(about.faq.items),
        ]}
      />
    </>
  )
}
