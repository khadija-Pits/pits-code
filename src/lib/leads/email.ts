import 'server-only'

import { Resend } from 'resend'

import { deviceLabel } from '@/lib/devices'
import type { Lead } from '@/payload-types'

type EmailResult = { status: 'sent' | 'mocked' | 'failed'; error?: string }

const escape = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/**
 * Emails a new lead to the team. With no RESEND_API_KEY / LEADS_EMAIL_TO the
 * email is mocked: logged to the server console and marked "mocked" on the Lead.
 */
export async function sendLeadEmail(lead: Lead): Promise<EmailResult> {
  const rows: [string, string][] = [
    ['Name', `${lead.firstName} ${lead.lastName}`],
    ['Email', lead.email],
    ['Phone', lead.phone],
    ...(lead.company ? ([['Company', lead.company]] as [string, string][]) : []),
    ['Device', deviceLabel(lead.device)],
    ['Description', lead.message],
    ['Page', lead.sourcePage ?? ''],
  ]
  const subject = `New lead: ${lead.firstName} ${lead.lastName} – ${deviceLabel(lead.device)}`
  const text = rows.map(([k, v]) => `${k}: ${v}`).join('\n')

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.LEADS_EMAIL_TO
  const from = process.env.LEADS_EMAIL_FROM
  if (!apiKey || !to || !from) {
    console.info(`[leads] email mocked (no Resend config): ${subject}`)
    return { status: 'mocked' }
  }

  try {
    const html = `<table cellpadding="6">${rows
      .map(([k, v]) => `<tr><th align="left">${k}</th><td>${escape(v).replace(/\n/g, '<br>')}</td></tr>`)
      .join('')}</table>`
    const { error } = await new Resend(apiKey).emails.send({
      from,
      to: to.split(',').map((s) => s.trim()),
      replyTo: lead.email,
      subject,
      text,
      html,
    })
    if (error) return { status: 'failed', error: error.message.slice(0, 500) }
    return { status: 'sent' }
  } catch (err) {
    return { status: 'failed', error: String(err).slice(0, 500) }
  }
}
