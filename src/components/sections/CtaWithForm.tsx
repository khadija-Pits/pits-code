import { CircleCheck } from 'lucide-react'

import { LeadForm } from '@/components/forms/LeadForm'
import type { FormCopy } from '@/content/types'

type Props = {
  eyebrow: string
  heading: string
  text: string
  bullets: string[]
  form: FormCopy
}

/** Red band with a white card: pitch + checklist on the left, lead form on the right. */
export function CtaWithForm({ eyebrow, heading, text, bullets, form }: Props) {
  return (
    <section className="bg-brand-red py-14" aria-labelledby="start-heading">
      <div className="container-site">
        <div className="grid items-center gap-8 rounded-card bg-white p-6 shadow-form md:p-10 lg:grid-cols-2">
          <div>
            <p className="inline-block rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">{eyebrow}</p>
            <h2 id="start-heading" className="mt-4 text-[1.875rem] leading-tight font-bold md:text-h2">
              {heading}
            </h2>
            <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink">{text}</p>
            <ul className="mt-5 space-y-2">
              {bullets.map((b) => (
                <li key={b} className="flex items-center gap-2 text-[0.9375rem] font-semibold">
                  <CircleCheck aria-hidden className="size-5 text-brand-red" />
                  {b}
                </li>
              ))}
            </ul>
          </div>
          <LeadForm title={form.title} subtitle={form.subtitle} className="shadow-card" />
        </div>
      </div>
    </section>
  )
}
