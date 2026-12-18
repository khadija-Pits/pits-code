'use client'

import { MapPin } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'

import type { ImageCopy } from '@/content/types'

type Props = { title: string; src: string; poster: ImageCopy }

/**
 * Facade for the third-party store-locator map: a local image until someone
 * asks for the interactive map, so its scripts never load on page view.
 */
export function MapFacade({ title, src, poster }: Props) {
  const t = useTranslations('map')
  const [active, setActive] = useState(false)

  return (
    <div className="relative h-[425px] overflow-hidden rounded-card border border-line bg-surface">
      {active ? (
        <iframe src={src} title={title} className="absolute inset-0 size-full border-0" />
      ) : (
        <>
          <Image src={poster.src} alt={poster.alt} fill sizes="(min-width: 1200px) 1140px, 100vw" className="object-cover" />
          <div className="absolute inset-0 grid place-items-center bg-white/30">
            <button
              type="button"
              onClick={() => setActive(true)}
              className="inline-flex items-center gap-2 rounded-btn bg-brand-red px-5 py-3 font-bold text-white shadow-card hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red"
            >
              <MapPin aria-hidden className="size-5" />
              {t('load')}
            </button>
          </div>
        </>
      )}
    </div>
  )
}
