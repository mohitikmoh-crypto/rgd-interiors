'use client'

import Link from 'next/link'
import { useActionState, useEffect, useId, useRef, useState } from 'react'
import { ArrowRight, Check, Loader2 } from 'lucide-react'
import { submitLead } from '@/app/actions/lead'
import { type LeadField, type LeadState, leadSchema, leadServiceOptions } from '@/lib/lead-schema'
import { cn } from '@/lib/utils'

const initialState: LeadState = { status: 'idle' }

type FieldProps = {
  name: LeadField
  label: string
  error?: string
  hint?: string
  children: (props: { id: string; 'aria-invalid': boolean; 'aria-describedby'?: string }) => React.ReactNode
  className?: string
}

function Field({ name, label, error, hint, children, className }: FieldProps) {
  const id = useId()
  const descId = error ? `${id}-error` : hint ? `${id}-hint` : undefined
  return (
    <div className={cn('flex flex-col gap-2', className)}>
      <label htmlFor={id} className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
        {label}
      </label>
      {children({ id, 'aria-invalid': Boolean(error), 'aria-describedby': descId })}
      {error ? (
        <p id={descId} className="text-sm text-destructive" role="alert" data-field={name}>
          {error}
        </p>
      ) : hint ? (
        <p id={descId} className="text-xs text-muted-foreground">
          {hint}
        </p>
      ) : null}
    </div>
  )
}

const inputClass =
  'h-12 w-full border-0 border-b border-input bg-transparent px-0 text-base text-foreground placeholder:text-muted-foreground/60 transition-colors focus:border-primary focus:outline-none focus:ring-0 aria-[invalid=true]:border-destructive'

export function LeadForm({ defaultService }: { defaultService?: string }) {
  const [state, formAction, pending] = useActionState(submitLead, initialState)
  const [clientErrors, setClientErrors] = useState<Partial<Record<LeadField, string>>>({})
  const formRef = useRef<HTMLFormElement>(null)
  const successRef = useRef<HTMLDivElement>(null)

  const errors = { ...(state.status === 'error' ? state.fieldErrors : {}), ...clientErrors }
  const values = state.status === 'error' ? state.values : undefined

  useEffect(() => {
    if (state.status === 'success') successRef.current?.focus()
  }, [state])

  const validate = (form: HTMLFormElement) => {
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>
    const parsed = leadSchema.safeParse({ ...data, consent: data.consent ?? '' })
    const next: Partial<Record<LeadField, string>> = {}
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as LeadField
        if (key && !next[key]) next[key] = issue.message
      }
    }
    return next
  }

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    const next = validate(e.currentTarget)
    setClientErrors(next)
    if (Object.keys(next).length > 0) {
      e.preventDefault()
      const first = e.currentTarget.querySelector<HTMLElement>('[aria-invalid="true"]')
      first?.focus()
    }
  }

  const clearError = (name: LeadField) =>
    setClientErrors((prev) => {
      if (!prev[name]) return prev
      const { [name]: _, ...rest } = prev
      return rest
    })

  if (state.status === 'success') {
    return (
      <div
        ref={successRef}
        tabIndex={-1}
        role="status"
        className="flex flex-col items-start gap-6 border border-border bg-card p-8 outline-none md:p-12"
      >
        <span className="flex size-12 items-center justify-center bg-primary text-primary-foreground">
          <Check className="size-6" aria-hidden="true" />
        </span>
        <div className="flex flex-col gap-3">
          <h3 className="text-2xl font-medium tracking-tight text-balance">
            Спасибо, {state.name}. Заявка получена.
          </h3>
          <p className="max-w-md leading-relaxed text-muted-foreground">
            Мы свяжемся с вами в ближайший рабочий день, чтобы уточнить задачу и предложить формат работы.
          </p>
        </div>
        <button
          type="button"
          onClick={() => window.location.reload()}
          className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground underline underline-offset-4 hover:text-foreground"
        >
          Отправить ещё одну заявку
        </button>
      </div>
    )
  }

  return (
    <form ref={formRef} action={formAction} onSubmit={onSubmit} noValidate className="flex flex-col gap-8">
      <div className="grid gap-8 md:grid-cols-2">
        <Field name="name" label="Имя *" error={errors.name} className="md:col-span-2">
          {(p) => (
            <input
              {...p}
              name="name"
              autoComplete="name"
              placeholder="Как к вам обращаться"
              defaultValue={values?.name}
              onChange={() => clearError('name')}
              className={inputClass}
            />
          )}
        </Field>
        <Field name="phone" label="Телефон" error={errors.phone}>
          {(p) => (
            <input
              {...p}
              name="phone"
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="+7 900 000-00-00"
              defaultValue={values?.phone}
              onChange={() => clearError('phone')}
              className={inputClass}
            />
          )}
        </Field>
        <Field name="email" label="Почта" error={errors.email}>
          {(p) => (
            <input
              {...p}
              name="email"
              type="email"
              autoComplete="email"
              placeholder="name@company.ru"
              defaultValue={values?.email}
              onChange={() => {
                clearError('email')
                clearError('phone')
              }}
              className={inputClass}
            />
          )}
        </Field>
        <Field name="service" label="Направление *" error={errors.service}>
          {(p) => (
            <select
              {...p}
              name="service"
              defaultValue={values?.service ?? defaultService ?? ''}
              onChange={() => clearError('service')}
              className={cn(inputClass, 'cursor-pointer appearance-none bg-[length:12px] bg-right bg-no-repeat')}
              style={{
                backgroundImage:
                  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 12 8'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%23555' fill='none' stroke-width='1.5'/%3E%3C/svg%3E\")",
              }}
            >
              <option value="" disabled>
                Выберите
              </option>
              {leadServiceOptions.map((o) => (
                <option key={o.value} value={o.value}>
                  {o.label}
                </option>
              ))}
            </select>
          )}
        </Field>
        <Field name="area" label="Площадь, м²" error={errors.area}>
          {(p) => (
            <input
              {...p}
              name="area"
              inputMode="decimal"
              placeholder="Например, 85"
              defaultValue={values?.area}
              onChange={() => clearError('area')}
              className={inputClass}
            />
          )}
        </Field>
        <Field name="message" label="О задаче" error={errors.message} className="md:col-span-2">
          {(p) => (
            <textarea
              {...p}
              name="message"
              rows={3}
              placeholder="Тип объекта, стадия, сроки, что важно учесть"
              defaultValue={values?.message}
              onChange={() => clearError('message')}
              className={cn(inputClass, 'h-auto min-h-24 resize-y py-3 leading-relaxed')}
            />
          )}
        </Field>
      </div>

      <div className="hidden" aria-hidden="true">
        <label>
          Компания
          <input name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-col gap-2">
        <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-muted-foreground">
          <input
            type="checkbox"
            name="consent"
            defaultChecked={values?.consent === 'on'}
            aria-invalid={Boolean(errors.consent)}
            onChange={() => clearError('consent')}
            className="mt-1 size-4 shrink-0 cursor-pointer accent-primary"
          />
          <span>
            Даю согласие на обработку персональных данных в соответствии с{' '}
            <Link href="/politika-konfidencialnosti" className="text-foreground underline underline-offset-4">
              политикой конфиденциальности
            </Link>
          </span>
        </label>
        {errors.consent && (
          <p className="text-sm text-destructive" role="alert">
            {errors.consent}
          </p>
        )}
      </div>

      {state.status === 'error' && Object.keys(state.fieldErrors).length === 0 && (
        <p role="alert" className="border-l-2 border-destructive pl-4 text-sm text-destructive">
          {state.message}
        </p>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          disabled={pending}
          className="group inline-flex h-14 items-center justify-center gap-3 bg-primary px-8 text-base font-medium text-primary-foreground transition-colors hover:bg-foreground disabled:cursor-wait disabled:opacity-70"
        >
          {pending ? (
            <>
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Отправляем
            </>
          ) : (
            <>
              Отправить заявку
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
            </>
          )}
        </button>
        <p className="text-xs text-muted-foreground">* Обязательные поля. Телефон или почта — на выбор.</p>
      </div>
    </form>
  )
}
