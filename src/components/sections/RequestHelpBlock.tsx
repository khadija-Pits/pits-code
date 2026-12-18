import Image from 'next/image'

import { LeadForm } from '@/components/forms/LeadForm'
import { requestHelpBlock } from '@/content/shared'

/** Closing "Request Help" block: photo with pitch on the left, form (with company) on the right. */
export function RequestHelpBlock({ formTitle, formSubtitle }: { formTitle: string; formSubtitle: string }) {
  const c = requestHelpBlock
  return (
    <section className="py-16" aria-labelledby="request-help-heading">
      <div className="container-site">
        <h2 id="request-help-heading" className="text-center text-[1.875rem] leading-tight font-bold md:text-h2">
          {c.heading}
        </h2>
        <div className="mt-8 grid overflow-hidden rounded-card bg-dark shadow-form lg:grid-cols-2">
          <div className="relative flex min-h-80 items-end p-6 text-white md:p-10">
            <Image src={c.image.src} alt={c.image.alt} fill sizes="(min-width: 1024px) 570px, 100vw" className="object-cover" />
            <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/55 to-black/20" />
            <div className="relative">
              <p className="inline-block rounded-full bg-brand-red px-3 py-1 text-xs font-bold">{c.eyebrow}</p>
              <p className="mt-3 text-3xl font-bold">{c.title}</p>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-white/90">{c.text}</p>
            </div>
          </div>
          <LeadForm title={formTitle} subtitle={formSubtitle} showCompany className="rounded-none shadow-none" />
        </div>
      </div>
    </section>
  )
}
