import type { Metadata } from 'next'
import { Open_Sans } from 'next/font/google'
import Image from 'next/image'
import Link from 'next/link'

import { getSiteSettings } from '@/lib/payload-data'
import { telHref } from '@/lib/phone'
import en from '../../messages/en.json'

import './(frontend)/globals.css'

/**
 * 404 for URLs that match no route (and for unknown service slugs, which the
 * proxy rewrites here). It bypasses the site layout, so it is a lean standalone
 * page. notFound() inside a page uses [locale]/not-found.tsx instead.
 */
const openSans = Open_Sans({ subsets: ['latin'], weight: ['400', '700'], display: 'swap', variable: '--font-open-sans' })

const t = en.notFound

export const metadata: Metadata = {
  title: `${t.title} | PITS Data Recovery`,
  robots: { index: false, follow: true },
}

export default async function GlobalNotFound() {
  const settings = await getSiteSettings('en')
  return (
    <html lang="en" className={openSans.variable}>
      <body className="flex min-h-dvh flex-col bg-surface">
        <header className="border-b border-line bg-white">
          <div className="container-site flex h-16 items-center lg:h-20">
            <Link href="/" aria-label="PITS Data Recovery home">
              <Image src="/images/brand/pits-logo.svg" alt="PITS Data Recovery" width={95} height={55} className="h-10 w-auto lg:h-[55px]" />
            </Link>
          </div>
        </header>
        <main className="container-site flex max-w-2xl flex-1 flex-col items-center justify-center py-24 text-center">
          <p className="text-6xl font-bold text-brand-red">404</p>
          <h1 className="mt-4 text-[1.875rem] leading-tight font-bold md:text-h2">{t.title}</h1>
          <p className="mt-4 text-[0.9375rem] text-ink">{t.text}</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="inline-flex h-11 items-center rounded-btn bg-brand-red px-5 font-bold text-white hover:bg-brand-red-dark">
              {t.home}
            </Link>
            <a
              href={telHref(settings.phone)}
              className="inline-flex h-11 items-center rounded-btn border border-brand-red bg-white px-5 font-bold text-brand-red hover:bg-brand-red hover:text-white"
            >
              {settings.phone}
            </a>
          </div>
        </main>
      </body>
    </html>
  )
}
