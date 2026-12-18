import { Globe, MessageSquareText, Phone } from 'lucide-react'
import { getTranslations } from 'next-intl/server'
import Image from 'next/image'

import { buttonVariants } from '@/components/ui/button'
import { SmartLink } from '@/components/ui/smart-link'
import { Link } from '@/i18n/navigation'
import { getCopyrightYear } from '@/lib/build-info'
import { getNavigation, getSiteSettings } from '@/lib/payload-data'
import { telHref } from '@/lib/phone'
import { cn } from '@/lib/utils'

/** Red call band + dark footer + bottom bar. Phone and menus come from Payload. */
export async function Footer({ locale }: { locale: string }) {
  const [settings, nav, year, t] = await Promise.all([
    getSiteSettings(locale),
    getNavigation(locale),
    getCopyrightYear(),
    getTranslations({ locale, namespace: 'footer' }),
  ])
  const phoneHref = telHref(settings.phone)

  return (
    <footer className="text-white">
      <section className="bg-cta-band py-10 text-center" aria-label={t('callBandLabel')}>
        <div className="container-site">
          {nav.footerCtaHeading ? (
            <p className="text-base font-semibold sm:text-lg">{nav.footerCtaHeading}</p>
          ) : null}
          <a
            href={phoneHref}
            className="mt-1 inline-block text-4xl font-bold tracking-tight hover:underline sm:text-5xl"
          >
            {settings.phone}
          </a>
        </div>
      </section>

      <div className="bg-dark py-14">
        <div className="container-site grid gap-10 md:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-0">
          <div className="lg:pr-10">
            <Link href="/" aria-label={t('home')} className="inline-block">
              <Image
                src="/images/brand/pits-logo-white.svg"
                alt="PITS Data Recovery"
                width={95}
                height={55}
              />
            </Link>
            {nav.footerAbout ? (
              <p className="mt-5 max-w-sm text-[0.9375rem] leading-relaxed text-white/85">
                {nav.footerAbout}
              </p>
            ) : null}
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/request-help/"
                className={cn(buttonVariants({ variant: 'outlineLight', size: 'sm' }))}
              >
                <MessageSquareText aria-hidden />
                {t('requestHelp')}
              </Link>
              <a href={phoneHref} className={cn(buttonVariants({ variant: 'outlineLight', size: 'sm' }))}>
                <Phone aria-hidden />
                {t('callNow')}
              </a>
            </div>
          </div>

          {(nav.footerColumns ?? []).map((col) => (
            <nav
              key={col.id ?? col.heading}
              aria-label={col.heading}
              className="lg:border-l lg:border-white/15 lg:px-8"
            >
              <p className="text-lg font-bold text-white">{col.heading}</p>
              <span aria-hidden className="mt-2 block h-0.5 w-16 bg-brand-red" />
              <ul className="mt-5 space-y-3">
                {(col.links ?? []).map((l) => (
                  <li key={l.id ?? l.label}>
                    <SmartLink
                      href={l.href}
                      className={cn(
                        'text-sm',
                        l.href ? 'text-white/90 hover:text-white hover:underline' : 'text-white/90',
                      )}
                    >
                      {l.label}
                    </SmartLink>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
      </div>

      <div className="bg-dark-3 py-4 text-sm">
        <div className="container-site flex flex-col items-center justify-between gap-3 md:flex-row">
          <p className="text-white/85">{t('copyright', { year })}</p>
          {settings.offices?.length ? (
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-white/85">{t('globalLabs')}</span>
              {settings.offices.map((o) => (
                <SmartLink
                  key={o.id ?? o.label}
                  href={o.url}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-white/90 hover:bg-white/20"
                >
                  <Globe aria-hidden className="size-3.5" />
                  {o.label}
                </SmartLink>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </footer>
  )
}
