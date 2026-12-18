import { z } from 'zod'

import { deviceValues } from '@/lib/devices'

/** Max length of the description, as on the live form. */
export const MESSAGE_MAX = 255

/**
 * Lead form schema, shared by the browser (React Hook Form) and the Server Action.
 * Error messages are keys under `leadForm.errors` in messages/<locale>.json.
 */
export const leadSchema = z.object({
  firstName: z.string().trim().min(1, 'required').max(80, 'tooLong'),
  lastName: z.string().trim().min(1, 'required').max(80, 'tooLong'),
  email: z.string().trim().min(1, 'required').pipe(z.email('email')).pipe(z.string().max(160, 'tooLong')),
  phone: z
    .string()
    .trim()
    .min(1, 'required')
    .refine((v) => /^[\d\s().+-]+$/.test(v) && v.replace(/\D/g, '').length >= 10 && v.replace(/\D/g, '').length <= 15, 'phone'),
  company: z.string().trim().max(120, 'tooLong').optional(),
  device: z.enum(deviceValues, { error: 'device' }),
  message: z.string().trim().min(1, 'required').max(MESSAGE_MAX, 'tooLong'),
})

export type LeadInput = z.infer<typeof leadSchema>

/** Extra, non-visible fields sent with the form. */
export const leadMetaSchema = z.object({
  sourcePage: z.string().max(200).optional(),
  utmSource: z.string().max(100).optional(),
  utmMedium: z.string().max(100).optional(),
  utmCampaign: z.string().max(100).optional(),
  turnstileToken: z.string().max(4096).optional(),
  /** Honeypot: real users never fill this in. */
  website: z.string().max(200).optional(),
})

export type LeadMeta = z.infer<typeof leadMetaSchema>

export type LeadResult =
  | { ok: true }
  | { ok: false; error: 'invalid' | 'captcha' | 'server'; fieldErrors?: Partial<Record<keyof LeadInput, string>> }
