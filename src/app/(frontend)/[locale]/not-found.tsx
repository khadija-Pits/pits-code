import { Phone } from 'lucide-react'
import { getTranslations } from 'next-intl/server'

import { buttonVariants } from '@/components/ui/button'
import { Link } from '@/i18n/navigation'
import { cn } from '@/lib/utils'

/** Branded "page not found", rendered inside the site layout (header + footer). */
export default async function NotFound() {
  const t = await getTranslations('notFound')
  return (
    <section className="bg-surface py-24">
      <div className="container-site max-w-2xl text-center">
        <p className="text-6xl font-bold text-brand-red">404</p>
        <h1 className="mt-4 text-[1.875rem] leading-tight font-bold md:text-h2">{t('title')}</h1>
        <p className="mt-4 text-[0.9375rem] text-ink">{t('text')}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/" className={cn(buttonVariants())}>
            {t('home')}
          </Link>
          <Link href="/request-help/" className={cn(buttonVariants({ variant: 'outline' }), 'bg-white')}>
            <Phone aria-hidden />
            {t('help')}
          </Link>
        </div>
      </div>
    </section>
  )
}
