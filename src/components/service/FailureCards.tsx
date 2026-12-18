import { ArrowDown, Droplets, Flame, HardDrive, Settings2, Skull, Volume2, Wrench, Zap, type LucideIcon } from 'lucide-react'

import { SectionHeading } from '@/components/sections/SectionHeading'
import { SmartLink } from '@/components/ui/smart-link'
import type { CardCopy, FailureIconName } from '@/content/types'

const icons: Record<FailureIconName, LucideIcon> = {
  clicking: Volume2,
  dropped: ArrowDown,
  water: Droplets,
  dead: Skull,
  repair: Wrench,
  crashed: Zap,
  fire: Flame,
  firmware: Settings2,
  logical: HardDrive,
}

type Props = { heading: string; cards: Array<CardCopy & { icon: FailureIconName }> }

/** Failure scenarios: icon cards; the whole card links when the target page exists. */
export function FailureCards({ heading, cards }: Props) {
  return (
    <section className="bg-surface py-16" aria-labelledby="failures-heading">
      <div className="container-site">
        <SectionHeading id="failures-heading" title={heading} />
        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {cards.map((card) => {
            const Icon = icons[card.icon]
            return (
              <li key={card.title}>
                <SmartLink
                  href={card.link?.href}
                  fallback="div"
                  className="group block h-full rounded-card border border-line bg-white p-6 transition-shadow hover:shadow-card"
                >
                  <Icon aria-hidden strokeWidth={1.5} className="size-8 text-muted group-hover:text-brand-red" />
                  <h3 className="mt-4 text-lg font-bold">{card.title}</h3>
                  <p className="mt-2 text-[0.9375rem] leading-relaxed text-ink">{card.text}</p>
                </SmartLink>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
