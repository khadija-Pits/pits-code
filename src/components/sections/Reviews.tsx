import { getTranslations } from 'next-intl/server'

import { getReviews, getSiteSettings } from '@/lib/payload-data'
import type { Media, Review } from '@/payload-types'

import { type ReviewCardData, ReviewList, Stars } from './ReviewList'

export const REVIEWS_PAGE_SIZE = 3

export const toReviewCard = (r: Review): ReviewCardData => ({
  id: r.id,
  name: r.name,
  text: r.text,
  rating: r.rating,
  avatar: typeof r.avatar === 'object' && r.avatar ? ((r.avatar as Media).sizes?.thumb?.url ?? (r.avatar as Media).url ?? null) : null,
})

/** Google reviews: first page rendered at build time, "Load More" fetches the rest from /api/reviews/. */
type Props = {
  locale: string
  deviceTypes?: string[]
  /** Centered section heading + intro (Request Help). Default: compact "Customer Reviews" bar. */
  heading?: string
  intro?: string
}

export async function Reviews({ locale, deviceTypes, heading, intro }: Props) {
  const [settings, page, t] = await Promise.all([
    getSiteSettings(locale),
    getReviews({ deviceTypes, limit: REVIEWS_PAGE_SIZE }),
    getTranslations({ locale, namespace: 'reviews' }),
  ])
  if (!page.docs.length) return null
  const rating = settings.reviewRating ?? 4.9

  return (
    <section className="py-12" aria-labelledby="reviews-heading">
      <div className="container-site">
        {heading ? (
          <div className="mb-6 text-center">
            <h2 id="reviews-heading" className="text-[1.875rem] leading-tight font-bold md:text-h2">
              {heading}
            </h2>
            {intro ? <p className="mx-auto mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-ink">{intro}</p> : null}
          </div>
        ) : null}
        <div className={heading ? 'flex flex-wrap items-center justify-center gap-3' : 'flex flex-wrap items-center justify-between gap-3'}>
          {heading ? null : (
            <h2 id="reviews-heading" className="text-2xl font-bold">
              {t('heading')}
            </h2>
          )}
          <p className="flex items-center gap-2 text-sm">
            <span className="text-2xl font-bold text-heading">{rating}</span>
            <Stars rating={Math.round(rating)} label={t('ratingLabel', { rating })} />
            <span className="text-muted">{t('basedOn', { count: settings.reviewCount ?? 6900 })}</span>
          </p>
        </div>
        <ReviewList
          initial={page.docs.map(toReviewCard)}
          total={page.totalDocs}
          pageSize={REVIEWS_PAGE_SIZE}
          deviceTypes={deviceTypes}
        />
      </div>
    </section>
  )
}
