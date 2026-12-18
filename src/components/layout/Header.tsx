import { LogIn } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'

import { buttonVariants } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { toHeaderNav } from '@/lib/nav'
import { getNavigation, getSiteSettings } from '@/lib/payload-data'
import { telHref } from '@/lib/phone'
import { cn } from '@/lib/utils'

import { DesktopNav } from './DesktopNav'
import { MobileNav } from './MobileNav'

const phonePill =
  'inline-flex items-center rounded-[5px] bg-brand-red px-3 py-1 text-[0.9375rem] font-bold text-white hover:bg-brand-red-dark'

/** Site header: dark top bar (desktop) + sticky main bar with mega menus. */
export async function Header({ locale }: { locale: string }) {
  const [settings, nav, t] = await Promise.all([
    getSiteSettings(locale),
    getNavigation(locale),
    getTranslations({ locale, namespace: 'header' }),
  ])
  const items = toHeaderNav(nav, settings)
  const phoneHref = telHref(settings.phone)

  return (
    <>
      <div className="hidden bg-dark-2 lg:block">
        <div className="container-site flex h-[35px] items-center justify-between">
          <a href={phoneHref} className={cn(phonePill, 'py-0.5')} aria-label={t('callUs', { phone: settings.phone })}>
            {settings.phone}
          </a>
          <div className="flex items-center gap-4">
            {settings.portalUrl ? (
              <a
                href={settings.portalUrl}
                className={cn(buttonVariants({ variant: 'white', size: 'xs' }), 'h-[27px]')}
              >
                {t('signIn')}
                <LogIn aria-hidden />
              </a>
            ) : null}
            <Link
              href="/request-help/"
              className={cn(buttonVariants({ size: 'xs' }), 'h-[27px] text-[0.9375rem]')}
            >
              {t('requestHelp')}
            </Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-line bg-white">
        <div className="container-site flex h-16 items-center justify-between gap-4 lg:h-20">
          <Link href="/" className="shrink-0" aria-label={t('home')}>
            <Image
              src="/images/brand/pits-logo.svg"
              alt="PITS Data Recovery"
              width={95}
              height={55}
              className="h-10 w-auto lg:h-[55px]"
              loading="eager"
            />
          </Link>

          <DesktopNav items={items} />

          <div className="flex items-center gap-3 lg:hidden">
            <a href={phoneHref} className={phonePill} aria-label={t('callUs', { phone: settings.phone })}>
              {settings.phone}
            </a>
            <MobileNav
              items={items}
              phone={settings.phone}
              phoneHref={phoneHref}
              portalUrl={settings.portalUrl ?? undefined}
              labels={{
                open: t('openMenu'),
                close: t('closeMenu'),
                requestHelp: t('requestHelp'),
                signIn: t('signIn'),
              }}
            />
          </div>
        </div>
      </header>
    </>
  )
}
