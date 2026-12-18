import type { Metadata } from 'next'
import { hasLocale, NextIntlClientProvider } from 'next-intl'
import { getTranslations, setRequestLocale } from 'next-intl/server'
import { Open_Sans } from 'next/font/google'
import { notFound } from 'next/navigation'

import { Footer } from '@/components/layout/Footer'
import { Header } from '@/components/layout/Header'
import { JsonLd } from '@/components/seo/JsonLd'
import { routing } from '@/i18n/routing'
import { getSiteSettings } from '@/lib/payload-data'
import { organizationJsonLd } from '@/lib/seo/jsonld'
import { siteName, siteUrl } from '@/lib/seo/site'

import '../globals.css'

const openSans = Open_Sans({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-open-sans',
})

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: siteName, template: `%s | ${siteName}` },
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
    ],
  },
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

type Props = {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params
  if (!hasLocale(routing.locales, locale)) notFound()
  setRequestLocale(locale)

  const [settings, t] = await Promise.all([
    getSiteSettings(locale),
    getTranslations({ locale, namespace: 'common' }),
  ])

  return (
    <html lang={locale} className={openSans.variable}>
      <body>
        <a
          href="#main-content"
          className="sr-only z-[60] rounded-btn bg-brand-navy px-4 py-2 font-bold text-white focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
        >
          {t('skipToContent')}
        </a>
        <NextIntlClientProvider>
          <Header locale={locale} />
          <main id="main-content" tabIndex={-1} className="outline-none">
            {children}
          </main>
          <Footer locale={locale} />
        </NextIntlClientProvider>
        <JsonLd data={organizationJsonLd(settings)} />
      </body>
    </html>
  )
}
