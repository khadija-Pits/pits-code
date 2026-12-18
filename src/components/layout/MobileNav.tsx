'use client'

import { ChevronDown, LogIn, Menu, Phone, X } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useRef } from 'react'

import { buttonVariants } from '@/components/ui/button'
import { SmartLink } from '@/components/ui/smart-link'
import { usePathname } from '@/i18n/navigation'
import type { NavItemData } from '@/lib/nav'
import { cn } from '@/lib/utils'

type Props = {
  items: NavItemData[]
  phone: string
  phoneHref: string
  portalUrl?: string
  labels: { open: string; close: string; requestHelp: string; signIn: string }
}

/**
 * Mobile/tablet drawer. A native <dialog> (showModal) gives us focus trapping,
 * Escape to close and an inert page behind it without extra code.
 */
export function MobileNav({ items, phone, phoneHref, portalUrl, labels }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const pathname = usePathname()

  const open = () => dialogRef.current?.showModal()
  const close = () => dialogRef.current?.close()

  // Close when navigating.
  useEffect(() => {
    dialogRef.current?.close()
  }, [pathname])

  return (
    <>
      <button
        type="button"
        onClick={open}
        aria-label={labels.open}
        aria-haspopup="dialog"
        className="-mr-2 grid size-11 place-items-center rounded-md text-ink hover:text-brand-red lg:hidden"
      >
        <Menu aria-hidden className="size-7" />
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        className="m-0 ml-auto h-dvh max-h-none w-[min(24rem,88vw)] max-w-none bg-white p-0 text-ink backdrop:bg-black/50 open:animate-in open:slide-in-from-right"
        onClick={(e) => {
          // Click on the backdrop (the dialog element itself) closes it.
          if (e.target === e.currentTarget) close()
        }}
      >
        <div className="flex h-full flex-col">
          <div className="flex h-16 shrink-0 items-center justify-between border-b border-line px-5">
            <Image src="/images/brand/pits-logo.svg" alt="PITS Data Recovery" width={69} height={40} />
            <button
              type="button"
              onClick={close}
              aria-label={labels.close}
              className="-mr-2 grid size-11 place-items-center rounded-md hover:text-brand-red"
            >
              <X aria-hidden className="size-6" />
            </button>
          </div>

          <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-3">
            <ul className="divide-y divide-line">
              {items.map((item) =>
                item.columns.length ? (
                  <li key={item.id}>
                    <details className="group">
                      <summary className="flex cursor-pointer list-none items-center justify-between py-3.5 text-base font-semibold [&::-webkit-details-marker]:hidden">
                        {item.label}
                        <ChevronDown
                          aria-hidden
                          className="size-5 text-muted transition-transform group-open:rotate-180"
                        />
                      </summary>
                      <div className="space-y-4 pb-4">
                        {item.columns.map((col, ci) => (
                          <div key={ci}>
                            {col.heading ? (
                              <p className="mb-1 text-xs font-bold tracking-wide text-brand-red uppercase">
                                {col.heading}
                              </p>
                            ) : null}
                            <ul>
                              {[...col.links, ...(col.footerLink ? [col.footerLink] : [])].map((l) => (
                                <li key={l.label}>
                                  <SmartLink
                                    href={l.href}
                                    className={cn(
                                      'block py-1.5 pl-3 text-[0.9375rem]',
                                      l.href ? 'text-ink hover:text-brand-red' : 'text-muted',
                                    )}
                                  >
                                    {l.label}
                                  </SmartLink>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    </details>
                  </li>
                ) : (
                  <li key={item.id}>
                    <SmartLink
                      href={item.href}
                      className={cn(
                        'block py-3.5 text-base font-semibold',
                        item.href ? 'hover:text-brand-red' : 'text-muted',
                      )}
                    >
                      {item.label}
                    </SmartLink>
                  </li>
                ),
              )}
            </ul>
          </nav>

          <div className="shrink-0 space-y-3 border-t border-line p-5">
            <SmartLink href="/request-help/" className={cn(buttonVariants(), 'w-full')}>
              {labels.requestHelp}
            </SmartLink>
            <div className="grid grid-cols-2 gap-3">
              <a href={phoneHref} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}>
                <Phone aria-hidden />
                {phone}
              </a>
              {portalUrl ? (
                <a href={portalUrl} className={cn(buttonVariants({ variant: 'outline', size: 'sm' }))}>
                  <LogIn aria-hidden />
                  {labels.signIn}
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </dialog>
    </>
  )
}
