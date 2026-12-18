import { MessageSquareText, Phone } from 'lucide-react'

import { buttonVariants } from '@/components/ui/button'
import { SmartLink } from '@/components/ui/smart-link'
import type { LinkCopy, StepCopy } from '@/content/types'
import { telHref } from '@/lib/phone'
import { cn } from '@/lib/utils'

import { SectionHeading } from './SectionHeading'

type Props = { heading: string; steps: StepCopy[]; phone: string; contact?: LinkCopy }

export function ProcessSteps({ heading, steps, phone, contact }: Props) {
  return (
    <section className="bg-surface py-16" aria-labelledby="process-heading">
      <div className="container-site">
        <SectionHeading id="process-heading" title={heading} />
        <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step.title} className="rounded-card bg-white p-6 shadow-card">
              <span aria-hidden className="grid size-10 place-items-center rounded-full bg-brand-red text-lg font-bold text-white">
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-bold">
                <span className="sr-only">Step {i + 1}: </span>
                {step.title}
              </h3>
              <p className="mt-3 text-[0.9375rem] leading-relaxed text-ink">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a href={telHref(phone)} className={cn(buttonVariants({ size: 'md' }))}>
            <Phone aria-hidden />
            {phone}
          </a>
          {contact?.href ? (
            <SmartLink href={contact.href} className={cn(buttonVariants({ variant: 'outline', size: 'md' }), 'bg-white')}>
              <MessageSquareText aria-hidden />
              {contact.label}
            </SmartLink>
          ) : null}
        </div>
      </div>
    </section>
  )
}
