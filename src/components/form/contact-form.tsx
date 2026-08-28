'use client'

import { useActionState } from 'react'

import { Button } from '@/components/ui/button'
import { CONTROL_CLASS, Field } from '@/components/ui/field'
import { FocusPoint } from '@/components/ui/focus-point'
import { CONTACT_LIMITS, CONTACT_TOPICS } from '@/data/contact'
import type { Locale } from '@/i18n/config'
import type { Dictionary } from '@/i18n/dictionaries'
import { HONEYPOT_FIELD } from '@/lib/validation/contact'
import { submitContact } from '@/server/contact/submit-contact'
import { initialContactFormState } from '@/server/contact/contact-form-state'

type ContactFormProps = {
  locale: Locale
  /** Copy is passed in: a client component cannot call getDictionary(). */
  copy: Dictionary['contact']
}

/**
 * The conversion point of the site, and the only interactive island in its section.
 *
 * It submits through a Server Action with `useActionState`, so it works before hydration
 * (a plain form POST) and re-validates everything on the server regardless of what the
 * browser checked — see .agents/03-architecture.md.
 *
 * Field wiring (label, `aria-describedby`, autocomplete) lives in `Field`; this component
 * only decides which fields exist.
 */
export function ContactForm({ locale, copy }: ContactFormProps) {
  const [state, formAction, pending] = useActionState(submitContact, initialContactFormState)

  if (state.status === 'success') {
    return (
      <div role="status" className="max-w-measure reveal-shown">
        <p className="font-display text-display-card">{copy.successTitle}</p>
        <p className="mt-3 text-body text-content-secondary">{copy.successBody}</p>
      </div>
    )
  }

  const fieldErrors = state.status === 'error' ? state.fieldErrors : undefined

  return (
    <form action={formAction} noValidate className="max-w-measure">
      {/* The locale travels with the payload: a Server Action cannot read root params,
          and error messages have to come back in the language being read. */}
      <input type="hidden" name="locale" value={locale} />

      <Field label={copy.fields.name} required error={fieldErrors?.name?.[0]}>
        {({ id, describedBy, invalid }) => (
          <input
            id={id}
            name="name"
            autoComplete="name"
            maxLength={CONTACT_LIMITS.name}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            className={CONTROL_CLASS}
          />
        )}
      </Field>

      <Field label={copy.fields.phone} hint={copy.optional} error={fieldErrors?.phone?.[0]}>
        {({ id, describedBy, invalid }) => (
          <input
            id={id}
            name="phone"
            type="tel"
            // On a phone this is the difference between a sent and an abandoned form.
            inputMode="tel"
            autoComplete="tel"
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            className={CONTROL_CLASS}
          />
        )}
      </Field>

      <Field label={copy.fields.email} hint={copy.optional} error={fieldErrors?.email?.[0]}>
        {({ id, describedBy, invalid }) => (
          <input
            id={id}
            name="email"
            type="email"
            autoComplete="email"
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            className={CONTROL_CLASS}
          />
        )}
      </Field>

      <fieldset className="mt-10">
        <legend className="font-mono text-label text-content-tertiary uppercase">
          {copy.fields.topic}
        </legend>
        <div className="mt-4 grid gap-2 sm:grid-cols-2">
          {CONTACT_TOPICS.map((topic) => (
            <label
              key={topic}
              className="group flex min-h-14 cursor-pointer items-center gap-3 border-b border-line px-1 py-3 text-body text-content-secondary has-[:checked]:border-accent has-[:checked]:text-content"
            >
              <FocusPoint className="size-1.5 opacity-0 transition-opacity duration-[var(--duration-fast)] group-has-[:checked]:opacity-100" />
              <input
                type="radio"
                name="topic"
                value={topic}
                className="size-4 accent-[var(--color-accent)]"
              />
              <span>{copy.topics[topic]}</span>
            </label>
          ))}
        </div>
        <p aria-live="polite" className="min-h-5 text-body-sm text-danger">
          {fieldErrors?.topic?.[0]}
        </p>
      </fieldset>

      <Field label={copy.fields.date} hint={copy.optional} error={fieldErrors?.date?.[0]}>
        {({ id, describedBy, invalid }) => (
          <input
            id={id}
            name="date"
            maxLength={80}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            className={CONTROL_CLASS}
          />
        )}
      </Field>

      <Field label={copy.fields.location} hint={copy.optional} error={fieldErrors?.location?.[0]}>
        {({ id, describedBy, invalid }) => (
          <input
            id={id}
            name="location"
            maxLength={120}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            className={CONTROL_CLASS}
          />
        )}
      </Field>

      <Field label={copy.fields.message} required error={fieldErrors?.message?.[0]}>
        {({ id, describedBy, invalid }) => (
          <textarea
            id={id}
            name="message"
            rows={5}
            maxLength={CONTACT_LIMITS.message}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            className={CONTROL_CLASS}
          />
        )}
      </Field>

      <Field label={copy.fields.usage} hint={copy.optional} error={fieldErrors?.usage?.[0]}>
        {({ id, describedBy, invalid }) => (
          <textarea
            id={id}
            name="usage"
            maxLength={240}
            rows={2}
            aria-describedby={describedBy}
            aria-invalid={invalid || undefined}
            className={CONTROL_CLASS}
          />
        )}
      </Field>

      {/* Honeypot: no human fills this in. Hidden from assistive technology and from the
          tab order, so it costs a real visitor nothing — unlike a captcha (ADR-0007).
          `sr-only` would still expose it to a screen reader, hence the inline offset. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label htmlFor={HONEYPOT_FIELD}>Company</label>
        <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} tabIndex={-1} autoComplete="off" />
      </div>

      <label className="mt-2 flex items-start gap-3 text-body-sm text-content-secondary">
        <input
          type="checkbox"
          name="consent"
          className="mt-1 size-4 shrink-0 accent-[var(--color-accent)]"
        />
        <span>{copy.consent}</span>
      </label>
      <p aria-live="polite" className="min-h-5 text-body-sm text-danger">
        {fieldErrors?.consent?.[0]}
      </p>

      {/* Delivery failed rather than validation: nothing is wrong with what the visitor
          typed, so no field is highlighted — they get a retry and another route instead. */}
      {state.status === 'error' && !fieldErrors && (
        <p role="alert" className="mb-4 text-body-sm text-danger">
          {copy.errorTitle} {copy.errorBody}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-4">
        <Button type="submit" size="lg" disabled={pending}>
          {pending ? copy.submitting : copy.submit}
        </Button>
        <span className="text-body-sm text-content-tertiary">{copy.note}</span>
      </div>
    </form>
  )
}
