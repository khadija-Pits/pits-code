'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { CircleCheck, LoaderCircle } from 'lucide-react'
import { useTranslations } from 'next-intl'
import { useEffect, useId, useRef, useState, useTransition } from 'react'
import { useForm, useWatch } from 'react-hook-form'

import { buttonVariants } from '@/components/ui/button'
import { deviceTypes } from '@/lib/devices'
import { submitLead } from '@/lib/leads/actions'
import { type LeadInput, MESSAGE_MAX, leadSchema } from '@/lib/leads/schema'
import { cn } from '@/lib/utils'

import { loadTurnstile, turnstileSiteKey } from './turnstile'

type Props = {
  title: string
  subtitle: string
  /** Shows the optional "Company name" field (Request Help blocks). */
  showCompany?: boolean
  className?: string
}

const field =
  'block w-full rounded-md border border-line bg-white px-3 text-[0.9375rem] text-ink placeholder:text-muted/80 transition-colors focus:border-brand-navy focus:outline-2 focus:outline-offset-0 focus:outline-brand-navy/30 aria-invalid:border-brand-red'

/** The one consultation form used across the site (hero, CTA blocks, Request Help). */
export function LeadForm({ title, subtitle, showCompany = false, className }: Props) {
  const t = useTranslations('leadForm')
  const uid = useId()
  const id = (name: string) => `${uid}-${name}`

  const [done, setDone] = useState(false)
  const [formError, setFormError] = useState<string | null>(null)
  const [pending, startTransition] = useTransition()

  const tsBox = useRef<HTMLDivElement>(null)
  const tsWidget = useRef<string | null>(null)
  const tsToken = useRef<string>('')
  const tsStarted = useRef(false)
  const doneHeading = useRef<HTMLHeadingElement>(null)

  const {
    register,
    handleSubmit,
    control,
    setError,
    formState: { errors },
  } = useForm<LeadInput>({
    resolver: zodResolver(leadSchema),
    mode: 'onTouched',
    defaultValues: { firstName: '', lastName: '', email: '', phone: '', company: '', message: '' },
  })
  const messageLength = useWatch({ control, name: 'message' })?.length ?? 0

  // Load Turnstile on the first interaction with the form, not on page load.
  const startTurnstile = () => {
    if (tsStarted.current || !turnstileSiteKey) return
    tsStarted.current = true
    loadTurnstile()
      .then((ts) => {
        if (!tsBox.current) return
        tsWidget.current = ts.render(tsBox.current, {
          sitekey: turnstileSiteKey,
          size: 'flexible',
          // Invisible unless Cloudflare needs the visitor to interact, so the form keeps no empty space for it.
          appearance: 'interaction-only',
          callback: (token) => {
            tsToken.current = token
            setFormError(null)
          },
          'expired-callback': () => (tsToken.current = ''),
          'error-callback': () => (tsToken.current = ''),
        })
      })
      .catch(() => {
        tsStarted.current = false
      })
  }

  useEffect(() => {
    const widget = tsWidget.current
    return () => {
      if (widget) window.turnstile?.remove(widget)
    }
  }, [])

  useEffect(() => {
    if (done) doneHeading.current?.focus()
  }, [done])

  const onSubmit = (data: LeadInput) => {
    setFormError(null)
    if (turnstileSiteKey && !tsToken.current) {
      startTurnstile()
      setFormError(t('errors.captcha'))
      return
    }
    const params = new URLSearchParams(window.location.search)
    const meta = {
      sourcePage: window.location.pathname,
      utmSource: params.get('utm_source') ?? undefined,
      utmMedium: params.get('utm_medium') ?? undefined,
      utmCampaign: params.get('utm_campaign') ?? undefined,
      turnstileToken: tsToken.current || undefined,
      website: (document.getElementById(id('website')) as HTMLInputElement | null)?.value || undefined,
    }
    startTransition(async () => {
      const res = await submitLead(data, meta).catch(() => ({ ok: false as const, error: 'server' as const }))
      if (res.ok) {
        setDone(true)
        return
      }
      if (res.error === 'invalid' && 'fieldErrors' in res && res.fieldErrors) {
        for (const [name, key] of Object.entries(res.fieldErrors)) {
          setError(name as keyof LeadInput, { message: key })
        }
      }
      setFormError(t(`errors.${res.error}`))
      tsToken.current = ''
      if (tsWidget.current) window.turnstile?.reset(tsWidget.current)
    })
  }

  const err = (name: keyof LeadInput) => {
    const key = errors[name]?.message
    return key ? (
      <p id={id(`${name}-error`)} className="mt-1 text-xs font-semibold text-brand-red">
        {t(`errors.${key}`)}
      </p>
    ) : null
  }
  const a11y = (name: keyof LeadInput) => ({
    id: id(name),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? id(`${name}-error`) : undefined,
  })

  return (
    <div className={cn('overflow-hidden rounded-card bg-white shadow-form', className)}>
      <div className="bg-brand-navy px-5 py-3.5 text-white">
        <h2 className="text-xl leading-tight font-bold text-white">{title}</h2>
        {!done ? <p className="mt-0.5 text-base font-semibold">{subtitle}</p> : null}
      </div>

      {done ? (
        <div className="px-6 py-10 text-center" role="status">
          <CircleCheck aria-hidden className="mx-auto size-12 text-brand-navy" />
          <h3 ref={doneHeading} tabIndex={-1} className="mt-3 text-xl font-bold outline-none">
            {t('successTitle')}
          </h3>
          <p className="mt-2 text-[0.9375rem] text-muted">{t('successText')}</p>
        </div>
      ) : (
        <form
          noValidate
          onSubmit={(e) => void handleSubmit(onSubmit)(e)}
          onFocusCapture={startTurnstile}
          onPointerDownCapture={startTurnstile}
          className="relative grid grid-cols-1 gap-3 p-5 sm:grid-cols-2"
          aria-label={title}
        >
          {showCompany ? (
            <div className="sm:col-span-2">
              <label htmlFor={id('company')} className="sr-only">
                {t('company')}
              </label>
              <input
                {...register('company')}
                {...a11y('company')}
                autoComplete="organization"
                placeholder={t('company')}
                className={cn(field, 'h-10')}
              />
              {err('company')}
            </div>
          ) : null}

          <div>
            <label htmlFor={id('firstName')} className="sr-only">
              {t('firstName')}
            </label>
            <input
              {...register('firstName')}
              {...a11y('firstName')}
              autoComplete="given-name"
              placeholder={t('firstName')}
              required
              className={cn(field, 'h-10')}
            />
            {err('firstName')}
          </div>
          <div>
            <label htmlFor={id('lastName')} className="sr-only">
              {t('lastName')}
            </label>
            <input
              {...register('lastName')}
              {...a11y('lastName')}
              autoComplete="family-name"
              placeholder={t('lastName')}
              required
              className={cn(field, 'h-10')}
            />
            {err('lastName')}
          </div>
          <div>
            <label htmlFor={id('email')} className="sr-only">
              {t('email')}
            </label>
            <input
              {...register('email')}
              {...a11y('email')}
              type="email"
              autoComplete="email"
              inputMode="email"
              placeholder={t('email')}
              required
              className={cn(field, 'h-10')}
            />
            {err('email')}
          </div>
          <div>
            <label htmlFor={id('phone')} className="sr-only">
              {t('phone')}
            </label>
            <div className="relative">
              <span
                aria-hidden
                className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-xs font-semibold text-muted"
              >
                US +1
              </span>
              <input
                {...register('phone')}
                {...a11y('phone')}
                type="tel"
                autoComplete="tel"
                inputMode="tel"
                placeholder={t('phone')}
                required
                className={cn(field, 'h-10 pl-14')}
              />
            </div>
            {err('phone')}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={id('device')} className="sr-only">
              {t('device')}
            </label>
            <select
              {...register('device')}
              {...a11y('device')}
              required
              defaultValue=""
              className={cn(field, 'h-10 pr-8')}
            >
              <option value="" disabled>
                {t('devicePlaceholder')}
              </option>
              {deviceTypes.map((d) => (
                <option key={d.value} value={d.value}>
                  {d.label}
                </option>
              ))}
            </select>
            {err('device')}
          </div>
          <div className="sm:col-span-2">
            <label htmlFor={id('message')} className="sr-only">
              {t('message')}
            </label>
            <textarea
              {...register('message')}
              {...a11y('message')}
              rows={3}
              maxLength={MESSAGE_MAX}
              placeholder={t('messagePlaceholder')}
              required
              className={cn(field, 'resize-y py-2')}
            />
            <div className="flex justify-between gap-3">
              {err('message') ?? <span />}
              <span className="mt-1 text-xs text-muted" aria-live="polite">
                {messageLength} / {MESSAGE_MAX}
              </span>
            </div>
          </div>

          {/* Honeypot: hidden from people and assistive tech. */}
          <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
            <label htmlFor={id('website')}>Website</label>
            <input id={id('website')} name="website" type="text" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="sm:col-span-2">
            <p className="text-[0.6875rem] leading-snug text-muted">{t('consent')}</p>
            {/* Turnstile mounts here; it only takes space when it shows a challenge. */}
            {turnstileSiteKey ? <div ref={tsBox} className="[&:has(iframe:not([style*='display: none']))]:mt-3" /> : null}
          </div>

          {formError ? (
            <p role="alert" className="text-sm font-semibold text-brand-red sm:col-span-2">
              {formError}
            </p>
          ) : null}

          <div className="sm:col-span-2">
            <button
              type="submit"
              disabled={pending}
              className={cn(buttonVariants({ variant: 'navy' }), 'h-10 min-w-36 px-6 text-base font-semibold')}
            >
              {pending ? <LoaderCircle aria-hidden className="animate-spin" /> : null}
              {pending ? t('sending') : t('submit')}
            </button>
          </div>
        </form>
      )}
    </div>
  )
}
