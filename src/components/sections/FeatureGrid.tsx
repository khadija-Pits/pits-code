import { ArrowRight } from 'lucide-react'

import { Icon } from '@/components/ui/icon'
import { SmartLink } from '@/components/ui/smart-link'
import type { FeatureCopy } from '@/content/types'

import { SectionHeading } from './SectionHeading'

/** "Why Choose Us": dark section with six feature cards. */
export function FeatureGrid({ heading, features }: { heading: string; features: FeatureCopy[] }) {
  return (
    <section className="bg-hero-dark py-16 text-white" aria-labelledby="why-heading">
      <div className="container-site">
        <SectionHeading id="why-heading" title={heading} invert />
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <li key={f.title} className="flex flex-col rounded-card border border-white/10 bg-white/[0.06] p-6 backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <span className="grid size-11 shrink-0 place-items-center rounded-md bg-brand-red">
                  <Icon name={f.icon} className="size-6 text-white" />
                </span>
                <h3 className="text-lg font-bold text-white">{f.title}</h3>
              </div>
              <p className="mt-4 flex-1 text-[0.9375rem] leading-relaxed text-white/90">{f.text}</p>
              {f.link ? (
                <SmartLink
                  href={f.link.href}
                  className={
                    f.link.href
                      ? 'mt-4 inline-flex items-center gap-1 self-end text-sm font-semibold text-white underline underline-offset-4 hover:text-white/80'
                      : 'mt-4 self-end text-sm font-semibold text-white/80'
                  }
                >
                  {f.link.label}
                  {f.link.href ? <ArrowRight aria-hidden className="size-4" /> : null}
                </SmartLink>
              ) : null}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
