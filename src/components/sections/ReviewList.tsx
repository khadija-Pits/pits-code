'use client'

import { BadgeCheck, LoaderCircle, Star } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'

import { buttonVariants } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export type ReviewCardData = { id: number; name: string; text: string; rating: number; avatar: string | null }

type Props = { initial: ReviewCardData[]; total: number; pageSize: number; deviceTypes?: string[] }

const AVATAR_COLORS = ['bg-brand-navy', 'bg-brand-red', 'bg-[#6d4cc2]', 'bg-[#1f7a5a]', 'bg-[#b7791f]']

export function Stars({ rating, label }: { rating: number; label: string }) {
  return (
    <span role="img" aria-label={label} className="inline-flex gap-0.5">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} aria-hidden className={cn('size-4', i < rating ? 'fill-star text-star' : 'text-line')} />
      ))}
    </span>
  )
}

/** Review cards plus "Load More" (client fetch from the public Reviews API). */
export function ReviewList({ initial, total, pageSize, deviceTypes }: Props) {
  const t = useTranslations('reviews')
  const [items, setItems] = useState(initial)
  const [page, setPage] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(false)

  const loadMore = async () => {
    setLoading(true)
    setError(false)
    const params = new URLSearchParams({
      'where[source][equals]': 'google',
      sort: '-featured,-date,createdAt',
      limit: String(pageSize),
      page: String(page + 1),
      depth: '1',
    })
    deviceTypes?.forEach((d, i) => params.append(`where[deviceType][in][${i}]`, d))
    try {
      const res = await fetch(`/api/reviews/?${params}`)
      if (!res.ok) throw new Error(String(res.status))
      const json = (await res.json()) as {
        docs: Array<{ id: number; name: string; text: string; rating: number; avatar?: { url?: string; sizes?: { thumb?: { url?: string } } } | null }>
      }
      setItems((prev) => [
        ...prev,
        ...json.docs
          .filter((d) => !prev.some((p) => p.id === d.id))
          .map((d) => ({
            id: d.id,
            name: d.name,
            text: d.text,
            rating: d.rating,
            avatar: d.avatar?.sizes?.thumb?.url ?? d.avatar?.url ?? null,
          })),
      ])
      setPage((p) => p + 1)
    } catch {
      setError(true)
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <ul className="mt-6 grid gap-5 md:grid-cols-3">
        {items.map((r, i) => (
          <ReviewCard key={r.id} review={r} color={AVATAR_COLORS[i % AVATAR_COLORS.length]!} />
        ))}
      </ul>
      {items.length < total ? (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={loadMore}
            disabled={loading}
            className={cn(buttonVariants({ variant: 'outline', size: 'sm' }), 'rounded-full border-ink text-ink hover:bg-ink hover:text-white')}
          >
            {loading ? <LoaderCircle aria-hidden className="animate-spin" /> : null}
            {loading ? t('loading') : t('loadMore')}
          </button>
          {error ? (
            <p role="alert" className="mt-2 text-sm text-brand-red">
              {t('loadError')}
            </p>
          ) : null}
        </div>
      ) : null}
    </>
  )
}

function ReviewCard({ review, color }: { review: ReviewCardData; color: string }) {
  const t = useTranslations('reviews')
  const [open, setOpen] = useState(false)
  const long = review.text.length > 220

  return (
    <li className="flex flex-col rounded-card border border-line bg-white p-5 shadow-card">
      <div className="flex items-center gap-3">
        {review.avatar ? (
          <Image src={review.avatar} alt="" width={40} height={40} className="size-10 rounded-full object-cover" />
        ) : (
          <span aria-hidden className={cn('grid size-10 place-items-center rounded-full text-lg font-bold text-white', color)}>
            {review.name.charAt(0).toUpperCase()}
          </span>
        )}
        <div>
          <p className="flex items-center gap-1 text-[0.9375rem] font-bold text-heading">
            {review.name}
            <BadgeCheck aria-label={t('verified')} className="size-4 text-[#1a73e8]" />
          </p>
          <p className="text-xs text-muted">{t('google')}</p>
        </div>
      </div>
      <div className="mt-3">
        <Stars rating={review.rating} label={t('ratingLabel', { rating: review.rating })} />
      </div>
      <p className={cn('mt-3 text-[0.9375rem] leading-relaxed text-ink', !open && long && 'line-clamp-5')}>{review.text}</p>
      {long ? (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          className="mt-2 self-start text-sm font-semibold text-brand-red hover:underline"
        >
          {open ? t('readLess') : t('readMore')}
        </button>
      ) : null}
    </li>
  )
}
