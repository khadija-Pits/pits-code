import Image from 'next/image'

import { CertificationBadges } from '@/components/sections/Certifications'
import { RichText } from '@/components/ui/rich-text'
import type { ImageCopy } from '@/content/types'

import { CheckList } from './CheckList'

type Props = { heading: string; text: string; listTitle: string; list: string[]; image: ImageCopy }

/** "Is PITS Data Recovery Legit?": photo, answer and guarantees, then the certification badges. */
export function LegitSection({ heading, text, listTitle, list, image }: Props) {
  return (
    <section className="bg-surface py-16" aria-labelledby="legit-heading">
      <div className="container-site">
        <h2 id="legit-heading" className="text-center text-[1.875rem] leading-tight font-bold md:text-h2">
          {heading}
        </h2>
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-2">
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(min-width: 1024px) 570px, 100vw"
            className="w-full rounded-card object-cover shadow-card"
          />
          <div className="text-[0.9375rem] leading-relaxed text-ink">
            <p>
              <RichText text={text} />
            </p>
            <h3 className="mt-5 text-lg font-bold text-heading">{listTitle}</h3>
            <CheckList items={list} />
          </div>
        </div>
        <CertificationBadges className="mt-10" />
      </div>
    </section>
  )
}
