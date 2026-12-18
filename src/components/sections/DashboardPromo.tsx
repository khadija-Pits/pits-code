import Image from 'next/image'

import { buttonVariants } from '@/components/ui/button'
import { Icon } from '@/components/ui/icon'
import type { FeatureCopy, ImageCopy } from '@/content/types'
import { cn } from '@/lib/utils'

type Props = {
  heading: string
  text: string
  features: FeatureCopy[]
  cta: string
  portalUrl?: string | null
  image: ImageCopy
}

export function DashboardPromo({ heading, text, features, cta, portalUrl, image }: Props) {
  return (
    <section className="py-16" aria-labelledby="dashboard-heading">
      <div className="container-site grid items-center gap-10 lg:grid-cols-[1fr_1.15fr]">
        <div>
          <h2 id="dashboard-heading" className="text-[1.875rem] leading-tight font-bold md:text-h2">
            {heading}
          </h2>
          <p className="mt-4 text-[0.9375rem] leading-relaxed text-ink">{text}</p>
          <ul className="mt-6 space-y-5">
            {features.map((f) => (
              <li key={f.title} className="flex gap-4">
                <span className="grid size-10 shrink-0 place-items-center rounded-md bg-tint-red">
                  <Icon name={f.icon} className="size-5 text-brand-red" />
                </span>
                <div>
                  <h3 className="text-base font-bold">{f.title}</h3>
                  <p className="text-[0.9375rem] text-ink">{f.text}</p>
                </div>
              </li>
            ))}
          </ul>
          {portalUrl ? (
            <a href={portalUrl} className={cn(buttonVariants({ size: 'md' }), 'mt-8')}>
              {cta}
            </a>
          ) : null}
        </div>
        <Image
          src={image.src}
          alt={image.alt}
          width={image.width}
          height={image.height}
          sizes="(min-width: 1024px) 600px, 100vw"
          className="w-full rounded-card shadow-card"
        />
      </div>
    </section>
  )
}
