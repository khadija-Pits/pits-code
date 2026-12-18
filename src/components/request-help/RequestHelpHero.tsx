import { Phone } from 'lucide-react'

import { LeadForm } from '@/components/forms/LeadForm'
import { buttonVariants } from '@/components/ui/button'
import type { FormCopy } from '@/content/types'
import { telHref } from '@/lib/phone'
import { cn } from '@/lib/utils'

type Props = {
  pill: string
  title: string
  text: string
  callLabel: string
  phone: string
  form: FormCopy
  breadcrumbs?: React.ReactNode
}

/** Light hero for /request-help/: copy and call button on the left, the full lead form (with Company) on the right. */
export function RequestHelpHero({ pill, title, text, callLabel, phone, form, breadcrumbs }: Props) {
  return (
    <section className="bg-hero-light py-12 lg:py-16">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1fr_minmax(0,500px)]">
        <div>
          {breadcrumbs}
          <span className="inline-block rounded-full bg-brand-red px-3 py-1 text-xs font-bold text-white">{pill}</span>
          <h1 className="mt-4 text-[2.25rem] leading-tight font-bold text-heading md:text-display">{title}</h1>
          <p className="mt-4 max-w-xl text-[0.9375rem] leading-relaxed text-ink">{text}</p>
          <a href={telHref(phone)} className={cn(buttonVariants({ size: 'md' }), 'mt-6')}>
            <Phone aria-hidden />
            {callLabel}
          </a>
        </div>
        <LeadForm title={form.title} subtitle={form.subtitle} showCompany />
      </div>
    </section>
  )
}
