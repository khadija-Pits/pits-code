'use client'

import { ChevronLeft, ChevronRight, Play } from 'lucide-react'
import { useTranslations } from 'next-intl'
import Image from 'next/image'
import { useRef, useState } from 'react'

import type { StoryCopy } from '@/content/types'

type Props = { heading: string; subheading: string; stories: StoryCopy[] }

/**
 * Customer video stories in a swipeable row. Each card is a facade: only the
 * poster loads; the <video> is created when someone presses play.
 */
export function Stories({ heading, subheading, stories }: Props) {
  const t = useTranslations('stories')
  const track = useRef<HTMLUListElement>(null)
  const [playing, setPlaying] = useState<number | null>(null)

  const scroll = (dir: 1 | -1) => {
    const el = track.current
    if (!el) return
    const card = el.querySelector('li')
    const step = card ? card.getBoundingClientRect().width + 20 : el.clientWidth
    el.scrollBy({ left: dir * step, behavior: 'smooth' })
  }

  return (
    <section className="pt-16" aria-labelledby="stories-heading">
      <div className="container-site text-center">
        <h2 id="stories-heading" className="text-[1.875rem] leading-tight font-bold md:text-h2">
          {heading}
        </h2>
        <p className="mx-auto mt-2 max-w-4xl text-[0.9375rem] text-ink">{subheading}</p>
      </div>

      <ul
        ref={track}
        className="mt-8 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth px-[max(1rem,calc((100vw-71.25rem)/2))] pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {stories.map((story, i) => (
          <li key={story.videoUrl} className="w-[min(85vw,420px)] shrink-0 snap-center overflow-hidden rounded-card border border-line bg-white">
            <div className="relative aspect-video bg-dark">
              {playing === i ? (
                <video
                  src={story.videoUrl}
                  poster={story.poster.src}
                  controls
                  autoPlay
                  playsInline
                  controlsList="nodownload"
                  className="size-full"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPlaying(i)}
                  className="group absolute inset-0 grid place-items-center"
                  aria-label={t('play', { title: story.headline })}
                >
                  <Image
                    src={story.poster.src}
                    alt=""
                    fill
                    sizes="420px"
                    className="object-cover"
                  />
                  <span className="relative grid size-14 place-items-center rounded-full bg-brand-red text-white shadow-lg transition-transform group-hover:scale-110">
                    <Play aria-hidden className="ml-0.5 size-6 fill-current" />
                  </span>
                </button>
              )}
            </div>
            <p className="p-4 text-sm font-bold text-heading uppercase">“{story.headline}”</p>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-center gap-3">
        <button
          type="button"
          onClick={() => scroll(-1)}
          aria-label={t('previous')}
          className="grid size-10 place-items-center rounded-full border border-line text-brand-red hover:bg-tint-red"
        >
          <ChevronLeft aria-hidden className="size-5" />
        </button>
        <button
          type="button"
          onClick={() => scroll(1)}
          aria-label={t('next')}
          className="grid size-10 place-items-center rounded-full border border-line text-brand-red hover:bg-tint-red"
        >
          <ChevronRight aria-hidden className="size-5" />
        </button>
      </div>
    </section>
  )
}
