import { ChevronRight } from 'lucide-react'

import { SmartLink } from '@/components/ui/smart-link'
import { cn } from '@/lib/utils'

export type Crumb = { name: string; href: string }

/** Visible breadcrumb trail; the last item is the current page. Pair with breadcrumbJsonLd(). */
export function Breadcrumbs({ items, invert, className }: { items: Crumb[]; invert?: boolean; className?: string }) {
  return (
    <nav aria-label="Breadcrumb" className={cn('mb-5 text-sm', className)}>
      <ol className="flex flex-wrap items-center gap-1.5">
        {items.map((c, i) => {
          const last = i === items.length - 1
          return (
            <li key={c.name} className="flex items-center gap-1.5">
              {last ? (
                <span aria-current="page" className={invert ? 'font-semibold text-white' : 'font-semibold text-heading'}>
                  {c.name}
                </span>
              ) : (
                <SmartLink
                  href={c.href}
                  className={invert ? 'text-white/80 hover:text-white hover:underline' : 'text-muted hover:text-brand-red hover:underline'}
                >
                  {c.name}
                </SmartLink>
              )}
              {!last ? <ChevronRight aria-hidden className={cn('size-3.5', invert ? 'text-white/60' : 'text-muted')} /> : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}
