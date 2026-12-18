import type { Navigation, SiteSetting } from '@/payload-types'

import type { NavIconName } from './nav-icons'
import { telHref } from './phone'

/** Plain, serialisable menu data for the header's client components. */
export type NavLinkData = { label: string; href: string; description?: string; icon?: NavIconName }
export type NavColumnData = { heading?: string; links: NavLinkData[]; footerLink?: NavLinkData; stack?: boolean }
export type NavPromoData = {
  heading: string
  icon?: NavIconName
  theme: 'slate' | 'charcoal'
  text?: string
  bullets: string[]
  cta?: { label: string; href: string }
}
export type NavItemData = {
  id: string
  label: string
  href: string
  columns: NavColumnData[]
  promo?: NavPromoData
}

const link = (l: { label?: string | null; href?: string | null; description?: string | null; icon?: NavIconName | null }) => ({
  label: l.label ?? '',
  href: l.href ?? '',
  ...(l.description ? { description: l.description } : {}),
  ...(l.icon ? { icon: l.icon } : {}),
})

export function toHeaderNav(nav: Navigation, settings: SiteSetting): NavItemData[] {
  return (nav.header ?? []).map((item, i) => {
    const promo = item.promo?.heading
      ? {
          heading: item.promo.heading,
          icon: item.promo.icon ?? undefined,
          theme: item.promo.theme ?? 'slate',
          text: item.promo.text ?? undefined,
          bullets: (item.promo.bullets ?? []).map((b) => b.text),
          cta: item.promo.ctaLabel
            ? {
                label: item.promo.ctaLabel,
                href:
                  item.promo.ctaType === 'phone' ? telHref(settings.phone) : (item.promo.ctaHref ?? ''),
              }
            : undefined,
        }
      : undefined
    return {
      id: item.id ?? String(i),
      label: item.label,
      href: item.href ?? '',
      columns: (item.columns ?? []).map((c) => ({
        heading: c.heading ?? undefined,
        stack: c.stack ?? false,
        links: (c.links ?? []).map(link),
        footerLink: c.footerLink?.label ? link(c.footerLink) : undefined,
      })),
      promo,
    }
  })
}
