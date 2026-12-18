import Image from 'next/image'

import { SmartLink } from '@/components/ui/smart-link'
import { certifications, certificationsIntro } from '@/content/shared'
import { cn } from '@/lib/utils'

/** "Certified. Secure. Trusted Nationwide." with the four badges. */
export function Certifications() {
  const c = certificationsIntro
  return (
    <section className="bg-surface py-14" aria-labelledby="certifications-heading">
      <div className="container-site text-center">
        <h2 id="certifications-heading" className="text-[1.875rem] leading-tight font-bold md:text-h2">
          <span className="rounded-md bg-brand-red px-2 text-white">{c.highlight}</span> {c.heading}
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-[0.9375rem] text-ink">{c.text}</p>
        <CertificationBadges className="mx-auto mt-8 max-w-3xl" />
      </div>
    </section>
  )
}

/** The four certification badges (also used on About). */
export function CertificationBadges({ className }: { className?: string }) {
  return (
        <ul className={cn('grid grid-cols-2 gap-4 sm:grid-cols-4', className)}>
          {certifications.map((item) => (
            <li key={item.label}>
              <SmartLink
                href={item.href}
                fallback="div"
                className="flex h-full flex-col items-center gap-3 rounded-card border-t-4 border-brand-red bg-white px-3 py-5 shadow-card"
              >
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  className="size-[60px] object-contain"
                />
                <span className="text-sm font-bold text-heading">{item.label}</span>
              </SmartLink>
            </li>
          ))}
        </ul>
  )
}
