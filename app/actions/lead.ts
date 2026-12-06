'use server'

import { headers } from 'next/headers'
import { deliverLead } from '@/lib/leads'
import { type LeadField, type LeadState, leadSchema } from '@/lib/lead-schema'

const recentSubmissions = new Map<string, number>()
const THROTTLE_MS = 30_000

export async function submitLead(_prev: LeadState, formData: FormData): Promise<LeadState> {
  const values = Object.fromEntries(
    ['name', 'phone', 'email', 'service', 'area', 'message', 'consent'].map((k) => [k, String(formData.get(k) ?? '')]),
  )

  // Honeypot: real visitors never see or fill this field.
  if (String(formData.get('company') ?? '') !== '') {
    return { status: 'success', name: values.name }
  }

  const parsed = leadSchema.safeParse(values)
  if (!parsed.success) {
    const fieldErrors: Partial<Record<LeadField, string>> = {}
    for (const issue of parsed.error.issues) {
      const key = issue.path[0] as LeadField
      if (key && !fieldErrors[key]) fieldErrors[key] = issue.message
    }
    return { status: 'error', message: 'Проверьте выделенные поля', fieldErrors, values }
  }

  const ip = (await headers()).get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  const last = recentSubmissions.get(ip)
  if (last && Date.now() - last < THROTTLE_MS) {
    return {
      status: 'error',
      message: 'Заявка уже отправлена. Повторить можно через несколько секунд.',
      fieldErrors: {},
      values,
    }
  }

  try {
    await deliverLead(parsed.data)
    recentSubmissions.set(ip, Date.now())
    return { status: 'success', name: parsed.data.name }
  } catch (error) {
    console.error('[lead] delivery failed', error)
    return {
      status: 'error',
      message: 'Не удалось отправить заявку. Попробуйте ещё раз или напишите нам на почту.',
      fieldErrors: {},
      values,
    }
  }
}
