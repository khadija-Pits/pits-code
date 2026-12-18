import { Icon } from '@/components/ui/icon'
import type { FeatureCopy } from '@/content/types'

/** Four small centered cards: icon, title, one-line benefit. */
export function WhyChooseCompact({ heading, items }: { heading: string; items: FeatureCopy[] }) {
  return (
    <section className="py-16" aria-labelledby="why-heading">
      <div className="container-site">
        <h2 id="why-heading" className="text-center text-[1.875rem] leading-tight font-bold md:text-h2">
          {heading}
        </h2>
        <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-5">
          {items.map((item) => (
            <li key={item.title} className="rounded-card border border-line bg-white px-4 py-6 text-center shadow-card">
              <span className="mx-auto grid size-11 place-items-center rounded-full bg-tint-red text-brand-red">
                <Icon name={item.icon} className="size-5" />
              </span>
              <h3 className="mt-3 font-bold text-heading">{item.title}</h3>
              <p className="mt-1 text-sm text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
