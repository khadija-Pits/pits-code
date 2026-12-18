'use client'

import { Play } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useState } from 'react'

import type { ImageCopy } from '@/content/types'
import { cn } from '@/lib/utils'

type Props = { youtubeId: string; title: string; poster: ImageCopy; className?: string }

/**
 * YouTube facade: shows a local poster and a play button; the YouTube player
 * (and its ~1 MB of scripts) loads only after a click, from youtube-nocookie.com.
 */
export function YouTubeFacade({ youtubeId, title, poster, className }: Props) {
  const t = useTranslations('video')
  const [active, setActive] = useState(false)

  return (
    <div className={cn('relative aspect-video overflow-hidden rounded-card bg-dark shadow-card', className)}>
      {active ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${youtubeId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <button
          type="button"
          onClick={() => setActive(true)}
          aria-label={t('play', { title })}
          className="group absolute inset-0 grid place-items-center"
        >
          <Image src={poster.src} alt="" fill sizes="(min-width: 1024px) 570px, 100vw" className="object-cover" />
          <span aria-hidden className="absolute inset-0 bg-black/20" />
          <span className="relative grid h-12 w-17 place-items-center rounded-xl bg-[#ff0000] text-white shadow-lg transition-transform group-hover:scale-110">
            <Play aria-hidden className="ml-0.5 size-6 fill-current" />
          </span>
          <span className="absolute inset-x-0 top-0 bg-gradient-to-b from-black/70 to-transparent p-4 text-left text-sm font-semibold text-white">
            {title}
          </span>
        </button>
      )}
    </div>
  )
}
