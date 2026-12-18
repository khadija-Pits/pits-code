'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

import { currentSite } from '@/i18n/sites'

import { sendLeadEmail } from './email'
import { type LeadResult, leadMetaSchema, leadSchema } from './schema'
import { verifyTurnstile } from './turnstile'

/**
 * Lead form Server Action: validate -> Turnstile -> save Lead -> email.
 * The Lead is always saved first, so no enquiry is lost if the email fails;
 * the email outcome is written back to the Lead (emailStatus).
 */
export async function submitLead(input: unknown, meta: unknown): Promise<LeadResult> {
  const parsed = leadSchema.safeParse(input)
  const parsedMeta = leadMetaSchema.safeParse(meta)
  if (!parsed.success || !parsedMeta.success) {
    const fieldErrors: Record<string, string> = {}
    for (const issue of parsed.error?.issues ?? []) {
      const key = String(issue.path[0])
      fieldErrors[key] ??= issue.message
    }
    return { ok: false, error: 'invalid', fieldErrors }
  }
  const data = parsed.data
  const m = parsedMeta.data

  // Honeypot filled in: pretend it worked, store nothing.
  if (m.website) return { ok: true }

  if (!(await verifyTurnstile(m.turnstileToken))) return { ok: false, error: 'captcha' }

  try {
    const payload = await getPayload({ config })
    const lead = await payload.create({
      collection: 'leads',
      overrideAccess: true,
      data: {
        status: 'new',
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        phone: data.phone,
        company: data.company || undefined,
        device: data.device,
        message: data.message,
        sourcePage: m.sourcePage,
        utm: { source: m.utmSource, medium: m.utmMedium, campaign: m.utmCampaign },
        site: currentSite.id,
        emailStatus: 'pending',
      },
    })

    const email = await sendLeadEmail(lead)
    await payload.update({
      collection: 'leads',
      id: lead.id,
      overrideAccess: true,
      data: { emailStatus: email.status, emailError: email.error },
    })
    return { ok: true }
  } catch (err) {
    console.error('[leads] could not save lead', err)
    return { ok: false, error: 'server' }
  }
}
