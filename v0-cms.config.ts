import { z } from 'zod'
import { defineCollection, defineConfig, fields } from 'v0-cms/config'

export default defineConfig({
  collections: {
    services: defineCollection({
      label: 'Услуги',
      schema: z.object({
        title: z.string().min(1),
        shortTitle: z.string().min(1),
        order: z.number().default(0),
        lead: fields.textarea(),
        audience: fields.textarea(),
        includes: z.array(z.string()).default([]),
        deliverables: z.array(z.string()).default([]),
        image: fields.image(),
        imageAlt: z.string().default(''),
        seoTitle: z.string(),
        seoDescription: fields.textarea(),
      }),
    }),
    projects: defineCollection({
      label: 'Проекты',
      schema: z.object({
        title: z.string().min(1),
        category: z.enum(['residential', 'commercial', 'audit']),
        status: z.enum(['draft', 'published']).default('published'),
        isDemo: z.boolean().default(true),
        order: z.number().default(0),
        objectType: z.string(),
        area: z.string().optional(),
        location: z.string().optional(),
        year: z.string().optional(),
        summary: fields.textarea(),
        task: fields.textarea(),
        solution: fields.textarea(),
        cover: fields.image(),
        coverAlt: z.string().default(''),
        gallery: z.array(fields.image()).default([]),
      }),
    }),
    faq: defineCollection({
      label: 'Вопросы и ответы',
      body: false,
      titleField: 'question',
      schema: z.object({
        question: z.string().min(1),
        answer: fields.textarea(),
        order: z.number().default(0),
      }),
    }),
    site: defineCollection({
      label: 'Контакты и реквизиты',
      body: false,
      titleField: 'name',
      schema: z.object({
        name: z.string(),
        email: fields.email(),
        phone: z.string().optional(),
        telegram: fields.url().optional(),
        whatsapp: fields.url().optional(),
        city: z.string().optional(),
        address: z.string().optional(),
        workingHours: z.string().optional(),
        legalName: z.string().optional(),
      }),
    }),
  },
})
