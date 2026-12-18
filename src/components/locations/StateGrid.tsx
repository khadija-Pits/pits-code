'use client'

import { MapPin, Search, X } from 'lucide-react'
import { useId, useMemo, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'

import { SmartLink } from '@/components/ui/smart-link'

export type StateItem = { name: string; code?: string | null; href: string }

/** Strip accents and punctuation so "washington dc" finds "Washington, D.C.". */
const normalize = (s: string) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9 ]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

/**
 * State grid with a client-side filter. Every state is in the static HTML;
 * the search only hides non-matching cards, so it works without a request.
 */
export function StateGrid({ heading, states }: { heading: string; states: StateItem[] }) {
  const t = useTranslations('locations')
  const [query, setQuery] = useState('')
  const inputId = useId()
  const headingId = useId()
  const inputRef = useRef<HTMLInputElement>(null)

  const indexed = useMemo(
    () => states.map((s) => ({ ...s, key: normalize(s.name), code: s.code?.toLowerCase() ?? '' })),
    [states],
  )
  const q = normalize(query)
  const visible = q ? indexed.filter((s) => s.key.includes(q) || s.code === q) : indexed

  return (
    <section aria-labelledby={headingId} className="py-16 lg:py-20">
      <div className="container-site">
        <h2 id={headingId} className="text-center text-[1.875rem] leading-tight font-bold text-heading md:text-h2">
          {heading}
        </h2>

        <div className="mx-auto mt-8 max-w-md">
          <label htmlFor={inputId} className="sr-only">
            {t('searchLabel')}
          </label>
          <div className="relative">
            <Search aria-hidden className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted" />
            <input
              ref={inputRef}
              id={inputId}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t('searchPlaceholder')}
              autoComplete="off"
              enterKeyHint="search"
              className="h-12 w-full rounded-card border border-line bg-white pr-11 pl-10 text-[0.9375rem] text-ink shadow-sm outline-none placeholder:text-muted focus-visible:border-brand-red focus-visible:ring-2 focus-visible:ring-brand-red/25 [&::-webkit-search-cancel-button]:hidden"
            />
            {query ? (
              <button
                type="button"
                onClick={() => {
                  setQuery('')
                  inputRef.current?.focus()
                }}
                aria-label={t('clear')}
                className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full text-muted hover:bg-surface hover:text-ink focus-visible:outline-2 focus-visible:outline-brand-red"
              >
                <X aria-hidden className="size-4" />
              </button>
            ) : null}
          </div>
          <p aria-live="polite" className="mt-2 min-h-5 text-center text-sm text-muted">
            {q ? t('results', { count: visible.length }) : ''}
          </p>
        </div>

        {visible.length ? (
          <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
            {visible.map((s) => (
              <li key={s.name}>
                <SmartLink
                  href={s.href}
                  fallback="div"
                  className="flex h-full min-h-[52px] items-center gap-2 rounded-[5px] border border-line border-l-4 border-l-brand-red bg-white px-3 py-2.5 text-sm leading-snug sm:min-h-[59px] sm:gap-2.5 sm:px-4 sm:py-3 sm:text-[0.9375rem] font-semibold text-heading transition-colors hover:text-brand-red"
                >
                  <MapPin aria-hidden className="size-4 shrink-0 text-muted" />
                  {s.name}
                </SmartLink>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-6 text-center text-ink">{t('noResults')}</p>
        )}
      </div>
    </section>
  )
}
