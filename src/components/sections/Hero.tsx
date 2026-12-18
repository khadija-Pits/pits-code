import Image from 'next/image'

import { LeadForm } from '@/components/forms/LeadForm'
import { Icon } from '@/components/ui/icon'
import type { FormCopy, IconName, ImageCopy } from '@/content/types'
import { telHref } from '@/lib/phone'
import { cn } from '@/lib/utils'

type Props = {
  title: string
  badge?: { lead: string; rest: string }
  text: string
  callLabel: string
  phone: string
  trust: ReadonlyArray<{ icon: IconName; label: string }>
  image: ImageCopy
  /** Lead form over the photo (Home). Without it the photo fills the right half (service pages). */
  form?: FormCopy
  /** Rendered above the H1, e.g. <Breadcrumbs>. */
  breadcrumbs?: React.ReactNode
}

/**
 * Dark hero: copy on the left, photo on the right half (desktop) with the lead
 * form on top of it. The photo is the desktop LCP image, so it is preloaded;
 * on mobile `sizes` makes the browser fetch only a tiny variant.
 */
export function Hero({ title, badge, text, callLabel, phone, trust, image, form, breadcrumbs }: Props) {
  return (
    <section className="relative overflow-hidden bg-hero-dark text-white">
      <div className="absolute inset-y-0 right-0 hidden w-1/2 lg:block">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 50vw, 1px"
          className="object-cover"
        />
      </div>

      <div className="container-site relative grid items-center gap-10 py-12 lg:min-h-[600px] lg:grid-cols-2 lg:py-16">
        <div className="lg:pr-6">
          {breadcrumbs}
          <h1 className="text-[2rem] leading-tight font-bold text-white sm:text-display">{title}</h1>

          {badge ? (
            <p className="mt-5 inline-flex flex-wrap items-center gap-1.5 rounded-md bg-white/15 p-1.5 text-sm font-bold uppercase md:text-base">
              <span className="px-1.5">{badge.lead}</span>
              <span className="rounded bg-brand-red px-2 py-0.5">{badge.rest}</span>
            </p>
          ) : null}

          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/90">{text}</p>

          <a
            href={telHref(phone)}
            className="mt-6 inline-block rounded-btn bg-brand-red px-5 py-3 transition-colors hover:bg-brand-red-dark"
          >
            <span className="block text-sm font-bold">{callLabel}</span>
            <span className="block text-[2.5rem] leading-tight font-bold">{phone}</span>
          </a>

          <ul className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm md:gap-x-0">
            {trust.map((item, i) => (
              <li
                key={item.label}
                className={cn('flex items-center gap-2', i > 0 && 'md:ml-3 md:border-l md:border-white/40 md:pl-3')}
              >
                <Icon name={item.icon} className="size-4" />
                {item.label}
              </li>
            ))}
          </ul>
        </div>

        {form ? (
          <LeadForm title={form.title} subtitle={form.subtitle} className="lg:ml-auto lg:max-w-[480px]" />
        ) : null}
      </div>
    </section>
  )
}
