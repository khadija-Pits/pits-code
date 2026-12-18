'use client'

import { ArrowRight, ChevronDown, CircleCheck } from 'lucide-react'
import { useCallback, useEffect, useId, useRef, useState } from 'react'

import { SmartLink } from '@/components/ui/smart-link'
import { usePathname } from '@/i18n/navigation'
import type { NavColumnData, NavItemData, NavLinkData } from '@/lib/nav'
import { cn } from '@/lib/utils'

import { NavIcon } from './NavIcon'

const CLOSE_DELAY = 150

/** Top-level item: #111827 / 500; hover, open and current page turn red with a red bar underneath. */
const topItem =
  'relative flex h-20 items-center gap-1 px-3.5 text-base font-medium text-ink-strong transition-colors hover:text-brand-red focus-visible:text-brand-red ' +
  'after:absolute after:inset-x-0 after:bottom-3 after:h-0.5 after:bg-brand-red after:opacity-0 after:transition-opacity ' +
  'hover:after:opacity-100 aria-[current=page]:text-brand-red aria-[current=page]:after:opacity-100 aria-expanded:text-brand-red aria-expanded:after:opacity-100'

/** Desktop main menu with mega menus (hover or click; Escape / outside click closes). */
export function DesktopNav({ items }: { items: NavItemData[] }) {
  const [open, setOpen] = useState<number | null>(null)
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const navRef = useRef<HTMLElement>(null)
  const triggers = useRef<Array<HTMLButtonElement | null>>([])
  const pathname = usePathname()
  const baseId = useId()

  const cancelClose = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }
  const close = useCallback((focusTrigger = false) => {
    setOpen((current) => {
      if (focusTrigger && current !== null) triggers.current[current]?.focus()
      return null
    })
  }, [])

  // Close on route change.
  useEffect(() => close(), [pathname, close])

  // Escape and outside click.
  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close(true)
    const onDown = (e: PointerEvent) => {
      if (!navRef.current?.contains(e.target as Node)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open, close])

  const isCurrent = (href: string) =>
    href && (href === '/' ? pathname === '/' : pathname.startsWith(href.replace(/\/$/, '')))

  return (
    <nav
      ref={navRef}
      aria-label="Main"
      className="hidden lg:block"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node)) close()
      }}
    >
      <ul className="flex items-center">
        {items.map((item, i) => {
          const hasMenu = item.columns.length > 0
          const panelId = `${baseId}-panel-${i}`
          if (!hasMenu) {
            return (
              <li key={item.id}>
                <SmartLink
                  href={item.href}
                  className={topItem}
                  aria-current={isCurrent(item.href) ? 'page' : undefined}
                >
                  {item.label}
                </SmartLink>
              </li>
            )
          }
          const isOpen = open === i
          return (
            <li
              key={item.id}
              onPointerEnter={(e) => {
                if (e.pointerType !== 'mouse') return
                cancelClose()
                setOpen(i)
              }}
              onPointerLeave={(e) => {
                if (e.pointerType !== 'mouse') return
                cancelClose()
                closeTimer.current = setTimeout(() => setOpen(null), CLOSE_DELAY)
              }}
            >
              <button
                ref={(el) => {
                  triggers.current[i] = el
                }}
                type="button"
                className={topItem}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {item.label}
                <ChevronDown
                  aria-hidden
                  className={cn('size-4 transition-transform', isOpen && 'rotate-180')}
                />
              </button>
              <MegaPanel id={panelId} item={item} hidden={!isOpen} />
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

/** Columns flagged `stack` render under the previous column (e.g. "Partner With Us" under "Insights"). */
function groupColumns(columns: NavColumnData[]) {
  const groups: NavColumnData[][] = []
  for (const col of columns) {
    if (col.stack && groups.length) groups[groups.length - 1]!.push(col)
    else groups.push([col])
  }
  return groups
}

function MegaPanel({ id, item, hidden }: { id: string; item: NavItemData; hidden: boolean }) {
  const groups = groupColumns(item.columns)
  const single = groups.length === 1
  return (
    <div id={id} hidden={hidden} className="absolute inset-x-0 top-full z-50">
      <div className="container-site flex justify-end">
        <div
          className={cn(
            'flex gap-8 rounded-xl border-t-2 border-brand-red bg-white p-8 shadow-[0_20px_40px_rgb(0_0_0/0.14)]',
            item.promo ? 'w-full' : 'w-full max-w-[800px]',
          )}
        >
          <div className="grid flex-1 gap-x-10 gap-y-6" style={{ gridTemplateColumns: `repeat(${groups.length}, minmax(0, 1fr))` }}>
            {groups.map((group, gi) => (
              <div key={gi} className="flex flex-col gap-7">
                {group.map((col, ci) => (
                  <MenuColumn key={ci} col={col} twoUp={single} />
                ))}
              </div>
            ))}
          </div>
          {item.promo ? <Promo promo={item.promo} wide={!single} /> : null}
        </div>
      </div>
    </div>
  )
}

function MenuColumn({ col, twoUp }: { col: NavColumnData; twoUp: boolean }) {
  return (
    <div className="flex flex-col">
      {col.heading ? (
        <p className="mb-4 flex items-center gap-4 text-xl font-semibold text-ink-strong">
          {col.heading}
          <span aria-hidden className="h-px flex-1 bg-line" />
        </p>
      ) : null}
      <ul className={cn('grid gap-x-6 gap-y-2', twoUp && 'grid-cols-2')}>
        {col.links.map((l) => (
          <li key={l.label}>
            <MenuLink link={l} />
          </li>
        ))}
      </ul>
      {col.footerLink ? (
        <div className={cn(twoUp ? 'mt-6 border-t border-line pt-6' : 'mt-3 px-2')}>
          <SmartLink
            href={col.footerLink.href}
            className="group inline-flex items-center gap-2 text-base font-medium text-brand-red"
          >
            {col.footerLink.label}
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-0.5" />
          </SmartLink>
        </div>
      ) : null}
    </div>
  )
}

function MenuLink({ link }: { link: NavLinkData }) {
  const live = Boolean(link.href)
  return (
    <SmartLink
      href={link.href}
      className={cn(
        'group flex items-center gap-3 rounded border border-transparent p-2',
        live &&
          'transition-colors hover:border-line hover:bg-menu-hover focus-visible:border-line focus-visible:bg-menu-hover',
      )}
    >
      {link.icon ? (
        <span
          className={cn(
            'grid size-[50px] shrink-0 place-items-center rounded-md bg-icon-box text-muted transition-colors',
            live &&
              'group-hover:bg-brand-red group-hover:text-white group-focus-visible:bg-brand-red group-focus-visible:text-white',
          )}
        >
          <NavIcon name={link.icon} className="size-6" strokeWidth={1.5} />
        </span>
      ) : null}
      <span className="min-w-0">
        <span
          className={cn(
            'block text-base leading-snug font-semibold text-ink-strong',
            live && 'group-hover:text-brand-red group-focus-visible:text-brand-red',
          )}
        >
          {link.label}
        </span>
        {link.description ? <span className="mt-0.5 block text-sm leading-snug text-muted">{link.description}</span> : null}
      </span>
    </SmartLink>
  )
}

/** Promo card; wider next to two link columns (Resources), as on the live site. */
function Promo({ promo, wide }: { promo: NonNullable<NavItemData['promo']>; wide: boolean }) {
  return (
    <aside
      className={cn(
        'flex shrink-0 flex-col self-start rounded-xl p-5 text-white',
        wide ? 'w-[380px]' : 'w-[300px]',
        promo.theme === 'charcoal' ? 'bg-promo-charcoal' : 'bg-promo-slate',
      )}
    >
      {promo.icon ? (
        <span className="mb-3 grid size-9 place-items-center rounded-full bg-brand-red">
          <NavIcon name={promo.icon} className="size-5" />
        </span>
      ) : null}
      <p className="text-xl font-bold">{promo.heading}</p>
      {promo.text ? <p className="mt-2 text-base leading-relaxed text-white/90">{promo.text}</p> : null}
      {promo.bullets.length ? (
        <ul className="mt-3 space-y-1.5">
          {promo.bullets.map((b) => (
            <li key={b} className="flex items-start gap-2 text-sm">
              <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0 text-emerald-400" />
              {b}
            </li>
          ))}
        </ul>
      ) : null}
      {promo.cta?.href ? (
        <SmartLink
          href={promo.cta.href}
          className="mt-4 inline-flex h-11 items-center justify-center gap-1.5 rounded-lg bg-brand-red px-4 text-base font-semibold text-white transition-colors hover:bg-brand-red-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
        >
          {promo.cta.label}
          <ArrowRight aria-hidden className="size-4" />
        </SmartLink>
      ) : null}
    </aside>
  )
}
