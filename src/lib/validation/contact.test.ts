import { describe, expect, it } from 'vitest'

import { CONTACT_LIMITS } from '@/data/contact'

import { createContactSchema, HONEYPOT_FIELD, toFieldErrors } from './contact'

const messages = {
  name: 'Podaj imię.',
  phone: 'Podaj numer telefonu (9 cyfr).',
  email: 'Podaj poprawny adres e-mail.',
  topic: 'Wybierz temat.',
  message: 'Napisz kilka słów.',
  consent: 'Zgoda jest wymagana.',
  maxLength: 'Maksymalnie {max} znaków.',
}

const schema = createContactSchema(messages)

const valid = {
  name: 'Anna Kowalska',
  phone: '+48 601 234 567',
  email: 'anna@example.com',
  topic: 'sport',
  message: 'Proszę o kontakt w sprawie wyceny.',
  consent: true,
}

describe('contact schema — happy path', () => {
  it('accepts a complete submission', () => {
    expect(schema.safeParse(valid).success).toBe(true)
  })

  it('trims whitespace instead of rejecting it', () => {
    const parsed = schema.parse({ ...valid, name: '  Anna  ' })

    expect(parsed.name).toBe('Anna')
  })

  /** Empty string from an untouched optional input must read as "not provided". */
  it('normalises an empty email to undefined', () => {
    expect(schema.parse({ ...valid, email: '' }).email).toBeUndefined()
  })
})

describe('contact schema — phone', () => {
  it.each(['601234567', '+48601234567', '48 601-234-567', '601 234 567'])('accepts %s', (phone) => {
    expect(schema.safeParse({ ...valid, phone }).success).toBe(true)
  })

  it.each(['12345', 'brak', '+48 601 234 56'])('rejects %s', (phone) => {
    expect(schema.safeParse({ ...valid, phone }).success).toBe(false)
  })

  it('accepts an empty optional phone', () => {
    expect(schema.safeParse({ ...valid, phone: '' }).success).toBe(true)
  })
})

describe('contact schema — required answers', () => {
  it('rejects a missing topic with our own message', () => {
    const result = schema.safeParse({ ...valid, topic: undefined })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(toFieldErrors(result.error).topic).toEqual([messages.topic])
    }
  })

  it('rejects an unchecked consent', () => {
    expect(schema.safeParse({ ...valid, consent: false }).success).toBe(false)
  })

  it('rejects a message below the minimum', () => {
    expect(schema.safeParse({ ...valid, message: 'hej' }).success).toBe(false)
  })

  it('interpolates the limit into the too-long message', () => {
    const result = schema.safeParse({ ...valid, message: 'x'.repeat(CONTACT_LIMITS.message + 1) })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(toFieldErrors(result.error).message?.[0]).toContain(String(CONTACT_LIMITS.message))
    }
  })
})

describe('honeypot', () => {
  it('accepts an empty honeypot', () => {
    expect(schema.safeParse({ ...valid, [HONEYPOT_FIELD]: '' }).success).toBe(true)
  })

  /** A filled honeypot is a bot. The action turns this into a silent success. */
  it('fails when the honeypot is filled', () => {
    const result = schema.safeParse({ ...valid, [HONEYPOT_FIELD]: 'Acme Ltd' })

    expect(result.success).toBe(false)
    if (!result.success) {
      expect(HONEYPOT_FIELD in toFieldErrors(result.error)).toBe(true)
    }
  })
})
