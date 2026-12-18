import { ArrowRight } from 'lucide-react'

import { SmartLink } from '@/components/ui/smart-link'
import type { ImageCopy, LinkCopy } from '@/content/types'

import { MapFacade } from './MapFacade'

type Props = {
  heading: string
  text: string
  map: { title: string; src: string; poster: ImageCopy }
  link: LinkCopy
}

/** "Expert Data Recovery Near You": intro, locator map (facade) and a link to /locations/. */
export function NearYou({ heading, text, map, link }: Props) {
  return (
    <section className="py-16" aria-labelledby="near-heading">
      <div className="container-site">
        <h2 id="near-heading" className="text-center text-[1.875rem] leading-tight font-bold md:text-h2">
          {heading}
        </h2>
        <p className="mx-auto mt-4 max-w-4xl text-center text-[0.9375rem] leading-relaxed text-ink">{text}</p>
        <div className="mt-8">
          <MapFacade {...map} />
        </div>
        <p className="mt-5 text-center">
          <SmartLink href={link.href} className="inline-flex items-center gap-1.5 font-bold text-brand-red hover:underline">
            {link.label}
            <ArrowRight aria-hidden className="size-4" />
          </SmartLink>
        </p>
      </div>
    </section>
  )
}
