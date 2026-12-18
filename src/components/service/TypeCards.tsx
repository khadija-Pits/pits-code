import Image from 'next/image'

import { SectionHeading } from '@/components/sections/SectionHeading'
import { SmartLink } from '@/components/ui/smart-link'
import type { CardCopy, ImageCopy } from '@/content/types'

type Props = { heading: string; text: string; cards: Array<CardCopy & { image: ImageCopy }> }

/** Device sub-types: photo, title, text and an outlined link button. */
export function TypeCards({ heading, text, cards }: Props) {
  return (
    <section className="py-16" aria-labelledby="types-heading">
      <div className="container-site">
        <SectionHeading id="types-heading" title={heading} text={text} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {cards.map((card) => (
            <li key={card.title} className="flex flex-col overflow-hidden rounded-card border border-line bg-white shadow-card">
              <div className="relative aspect-[4/3] bg-line">
                <Image src={card.image.src} alt={card.image.alt} fill sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw" className="object-cover" />
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="text-lg font-bold">{card.title}</h3>
                <p className="mt-2 flex-1 text-[0.9375rem] leading-relaxed text-ink">{card.text}</p>
                {card.link ? (
                  <SmartLink
                    href={card.link.href}
                    className={
                      card.link.href
                        ? 'mt-4 block rounded-btn border border-brand-red px-3 py-2 text-center text-sm font-bold text-brand-red hover:bg-brand-red hover:text-white'
                        : 'mt-4 block rounded-btn border border-line px-3 py-2 text-center text-sm font-bold text-muted'
                    }
                  >
                    {card.link.label}
                  </SmartLink>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
