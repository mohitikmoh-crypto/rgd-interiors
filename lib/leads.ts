import 'server-only'
import { type LeadInput, leadServiceOptions } from './lead-schema'

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)

/**
 * Sends a lead by email through Resend when RESEND_API_KEY and LEAD_EMAIL_TO are set.
 * Without them (local preview), the lead is only logged on the server.
 */
export async function deliverLead(lead: LeadInput) {
  const serviceLabel = leadServiceOptions.find((o) => o.value === lead.service)?.label ?? lead.service
  const rows: [string, string][] = [
    ['Имя', lead.name],
    ['Телефон', lead.phone || '—'],
    ['Почта', lead.email || '—'],
    ['Направление', serviceLabel],
    ['Площадь, м²', lead.area || '—'],
    ['Сообщение', lead.message || '—'],
  ]

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.LEAD_EMAIL_TO

  if (!apiKey || !to) {
    console.log('[lead] received (email delivery not configured):', Object.fromEntries(rows))
    return
  }

  const html = `<h2>Новая заявка с rgd-interiors.ru</h2><table cellpadding="6">${rows
    .map(([k, v]) => `<tr><td><b>${k}</b></td><td>${escapeHtml(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: process.env.LEAD_EMAIL_FROM ?? 'RGD <onboarding@resend.dev>',
      to: to.split(',').map((s) => s.trim()),
      reply_to: lead.email || undefined,
      subject: `Заявка: ${serviceLabel} — ${lead.name}`,
      html,
    }),
  })

  if (!res.ok) throw new Error(`Resend responded ${res.status}: ${await res.text()}`)
}
