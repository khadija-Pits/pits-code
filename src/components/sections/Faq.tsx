import { Plus } from 'lucide-react'

import type { FaqCopy } from '@/content/types'

import { SectionHeading } from './SectionHeading'

/**
 * FAQ accordion on native <details>: works without JavaScript, answers stay in
 * the HTML for search engines. Pair with faqJsonLd() on the page.
 */
export function Faq({ heading, items }: { heading: string; items: FaqCopy[] }) {
  return (
    <section className="py-16" aria-labelledby="faq-heading">
      <div className="container-site">
        <SectionHeading id="faq-heading" title={heading} />
        <div className="mx-auto mt-8 max-w-4xl divide-y divide-line overflow-hidden rounded-card border border-line bg-white">
          {items.map((item) => (
            <details key={item.question} name="faq" className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-[0.9375rem] font-semibold hover:text-brand-red [&::-webkit-details-marker]:hidden">
                {item.question}
                <Plus aria-hidden className="size-5 shrink-0 text-muted transition-transform group-open:rotate-45" />
              </summary>
              <p className="px-5 pb-5 text-[0.9375rem] leading-relaxed text-ink">{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}
