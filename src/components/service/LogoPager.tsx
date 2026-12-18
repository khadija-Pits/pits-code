'use client'

import { ChevronLeft, ChevronRight } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'

import type { ImageCopy } from '@/content/types'
import { cn } from '@/lib/utils'

const PER_PAGE = 6

/** Shows six brand logos at a time; arrows page through the rest. All logos stay in the HTML. */
export function LogoPager({ logos }: { logos: ImageCopy[] }) {
  const t = useTranslations('brands')
  const pages = Math.max(1, Math.ceil(logos.length / PER_PAGE))
  const [page, setPage] = useState(0)
  const go = (dir: 1 | -1) => setPage((p) => (p + dir + pages) % pages)

  return (
    <div className="relative rounded-card bg-white p-5 shadow-card sm:px-12">
      <ul className="grid grid-cols-2 gap-3" aria-live="polite">
        {logos.map((logo, i) => (
          <li
            key={logo.src}
            className={cn(
              'grid h-24 place-items-center rounded-md border border-line bg-white px-4',
              Math.floor(i / PER_PAGE) !== page && 'hidden',
            )}
          >
            <Image src={logo.src} alt={logo.alt} width={logo.width} height={logo.height} className="h-auto max-h-16 w-auto" />
          </li>
        ))}
      </ul>
      {pages > 1 ? (
        <>
          <button
            type="button"
            onClick={() => go(-1)}
            aria-label={t('previous')}
            className="absolute top-1/2 left-2 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-brand-red text-white hover:bg-brand-red-dark max-sm:hidden"
          >
            <ChevronLeft aria-hidden className="size-5" />
          </button>
          <button
            type="button"
            onClick={() => go(1)}
            aria-label={t('next')}
            className="absolute top-1/2 right-2 grid size-8 -translate-y-1/2 place-items-center rounded-full bg-brand-red text-white hover:bg-brand-red-dark max-sm:hidden"
          >
            <ChevronRight aria-hidden className="size-5" />
          </button>
          <div className="mt-3 flex justify-center gap-1 sm:hidden">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setPage(i)}
                aria-label={t('page', { page: i + 1 })}
                aria-current={i === page ? 'true' : undefined}
                className="group grid size-6 place-items-center rounded-full focus-visible:outline-2 focus-visible:outline-brand-red"
              >
                {/* 12px dot inside a 24px touch target */}
                <span aria-hidden className={cn('size-3 rounded-full', i === page ? 'bg-brand-red' : 'bg-line group-hover:bg-muted')} />
              </button>
            ))}
          </div>
        </>
      ) : null}
    </div>
  )
}
