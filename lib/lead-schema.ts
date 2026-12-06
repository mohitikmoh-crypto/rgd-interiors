import { z } from 'zod'

export const leadServiceOptions = [
  { value: 'zhilye', label: 'Жилое помещение' },
  { value: 'kommercheskie', label: 'Коммерческое помещение' },
  { value: 'audit', label: 'Аудит пространства' },
  { value: 'other', label: 'Другое / не определились' },
] as const

const phoneDigits = (v: string) => v.replace(/\D/g, '')

export const leadSchema = z
  .object({
    name: z.string().trim().min(2, 'Укажите имя').max(80, 'Слишком длинное имя'),
    phone: z
      .string()
      .trim()
      .max(30)
      .refine((v) => v === '' || (phoneDigits(v).length >= 10 && phoneDigits(v).length <= 15), {
        message: 'Проверьте номер телефона',
      }),
    email: z
      .string()
      .trim()
      .max(120)
      .refine((v) => v === '' || z.email().safeParse(v).success, { message: 'Проверьте адрес почты' }),
    service: z.enum(['zhilye', 'kommercheskie', 'audit', 'other'], { message: 'Выберите направление' }),
    area: z
      .string()
      .trim()
      .max(10)
      .refine((v) => v === '' || (/^\d+([.,]\d+)?$/.test(v) && Number(v.replace(',', '.')) > 0), {
        message: 'Укажите площадь числом',
      }),
    message: z.string().trim().max(2000, 'Не более 2000 символов'),
    consent: z.literal('on', { message: 'Необходимо согласие на обработку данных' }),
  })
  .refine((d) => d.phone !== '' || d.email !== '', {
    message: 'Укажите телефон или почту для связи',
    path: ['phone'],
  })

export type LeadInput = z.infer<typeof leadSchema>
export type LeadField = 'name' | 'phone' | 'email' | 'service' | 'area' | 'message' | 'consent'

export type LeadState =
  | { status: 'idle' }
  | { status: 'success'; name: string }
  | { status: 'error'; message: string; fieldErrors: Partial<Record<LeadField, string>>; values: Record<string, string> }
