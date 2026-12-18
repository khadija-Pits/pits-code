import { ArrowRight } from 'lucide-react'
import Image from 'next/image'

import { buttonVariants } from '@/components/ui/button'
import { SmartLink } from '@/components/ui/smart-link'
import type { LinkCopy, ServiceCardCopy } from '@/content/types'
import { cn } from '@/lib/utils'

import { SectionHeading } from './SectionHeading'

type Props = {
  heading: string
  text?: string
  cards: ServiceCardCopy[]
  more?: { title: string; text: string; link: LinkCopy }
}

/** Image cards with a red title bar; the description slides in on hover/focus. */
export function ServiceCards({ heading, text, cards, more }: Props) {
  return (
    <section className="py-16" aria-labelledby="services-heading">
      <div className="container-site">
        <SectionHeading id="services-heading" title={heading} text={text} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => (
            <li key={card.title}>
              <SmartLink
                href={card.href}
                fallback="div"
                className="group relative block aspect-[3/2] overflow-hidden rounded-card bg-line shadow-card"
              >
                <Image
                  src={card.image.src}
                  alt={card.image.alt}
                  fill
                  sizes="(min-width: 1024px) 365px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end bg-brand-red/90 px-4 py-2.5 text-white transition-all duration-300 group-hover:bg-brand-red/95 group-focus-visible:bg-brand-red/95">
                  <h3 className="text-base font-bold text-white">{card.title}</h3>
                  <div className="grid grid-rows-[0fr] transition-[grid-template-rows] duration-300 group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr]">
                    <span className="overflow-hidden text-sm leading-snug">
                      <span className="block pt-1.5">{card.text}</span>
                    </span>
                  </div>
                </div>
              </SmartLink>
            </li>
          ))}
          {more ? (
            <li className="flex flex-col justify-center rounded-card bg-white p-7 shadow-card">
              <h3 className="text-xl font-bold">{more.title}</h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink">{more.text}</p>
              {more.link.href ? (
                <SmartLink href={more.link.href} className={cn(buttonVariants({ size: 'sm' }), 'mt-5 self-start')}>
                  {more.link.label}
                  <ArrowRight aria-hidden />
                </SmartLink>
              ) : null}
            </li>
          ) : null}
        </ul>
      </div>
    </section>
  )
}
