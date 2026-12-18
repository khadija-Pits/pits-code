import { CallButtons } from '@/components/ui/call-buttons'
import { RichText } from '@/components/ui/rich-text'
import type { ImageCopy, LinkCopy } from '@/content/types'

import { LogoPager } from './LogoPager'

type Props = { heading: string; paragraphs: string[]; logos: ImageCopy[]; phone: string; contact: LinkCopy }

/** "We Recover Data from All … Brands": copy + call buttons, logo grid that pages through brands. */
export function BrandLogos({ heading, paragraphs, logos, phone, contact }: Props) {
  return (
    <section className="bg-surface py-16" aria-labelledby="brands-heading">
      <div className="container-site grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h2 id="brands-heading" className="text-[1.875rem] leading-tight font-bold md:text-h2">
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
          <CallButtons phone={phone} contact={contact} />
        </div>
        <LogoPager logos={logos} />
      </div>
    </section>
  )
}
