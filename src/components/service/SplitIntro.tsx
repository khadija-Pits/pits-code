import Image from 'next/image'

import { CallButtons } from '@/components/ui/call-buttons'
import { RichText } from '@/components/ui/rich-text'
import type { ImageCopy, LinkCopy } from '@/content/types'
import { cn } from '@/lib/utils'

type Props = {
  heading: string
  paragraphs: string[]
  image: ImageCopy
  /** Heading id; must be unique on the page. */
  id?: string
  /** Phone + Contact buttons under the copy. */
  actions?: { phone: string; contact?: LinkCopy }
  className?: string
}

/** Heading + paragraphs on the left, photo on the right. */
export function SplitIntro({ heading, paragraphs, image, id = 'intro-heading', actions, className }: Props) {
  return (
    <section className={cn('py-16', className)} aria-labelledby={id}>
      <div className="container-site grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 id={id} className="text-[1.875rem] leading-tight font-bold md:text-h2">
            {heading}
          </h2>
          <span aria-hidden className="mt-4 block h-0.5 w-20 bg-brand-red" />
          <div className="mt-5 space-y-4 text-[0.9375rem] leading-relaxed text-ink">
            {paragraphs.map((p, i) => (
              <p key={i}>
                <RichText text={p} />
              </p>
            ))}
          </div>
          {actions ? <CallButtons {...actions} /> : null}
        </div>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1024px) 570px, 100vw"
          className="w-full rounded-card object-cover shadow-card"
        />
      </div>
    </section>
  )
}
