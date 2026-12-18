import { setRequestLocale } from 'next-intl/server'
import Image from 'next/image'

import { getReviews, getSiteSettings, getStates, telHref } from '@/lib/payload-data'

// TEMPORARY setup-check page. Replaced by the real Home page in step 4.
export default async function SetupCheck({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  setRequestLocale(locale)

  const [settings, states, reviews] = await Promise.all([
    getSiteSettings(locale),
    getStates(locale),
    getReviews({ limit: 3 }),
  ])

  const swatches = [
    'bg-brand-red',
    'bg-brand-red-dark',
    'bg-brand-navy',
    'bg-ink',
    'bg-muted',
    'bg-line',
    'bg-tint-red',
    'bg-star',
  ]

  return (
    <main className="container-site py-16">
      <Image src="/images/brand/pits-logo.svg" alt="PITS Data Recovery" width={95} height={55} priority />
      <h1 className="mt-6 text-h2">Setup check</h1>
      <p className="text-muted">
        Static page reading Payload at build time. Phone from Site Settings:{' '}
        <a className="font-bold text-brand-red" href={telHref(settings.phone)}>
          {settings.phone}
        </a>{' '}
        · {states.length} states · {reviews.totalDocs} Google reviews · rating{' '}
        {settings.reviewRating} / {settings.reviewCount}+
      </p>
      <div className="mt-6 flex flex-wrap gap-3">
        {swatches.map((c) => (
          <div key={c} className={`${c} h-12 w-24 rounded-card border border-line`} title={c} />
        ))}
      </div>
      <div className="mt-8 bg-hero-dark rounded-card p-8 text-white">
        <p className="text-display font-bold text-white">Professional Data Recovery Services</p>
      </div>
    </main>
  )
}
