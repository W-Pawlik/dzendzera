import { z } from 'zod'

import { CONTACT_LIMITS, CONTACT_TOPICS } from '@/data/contact'

/**
 * The contact form is the site's conversion goal, so its schema is shared: the client
 * validates for UX, the Server Action re-validates the whole payload. Never trust the
 * client half — see .agents/03-architecture.md.
 *
 * The schema is a **factory** rather than a module constant because the messages are
 * localised. The client builds it from its dictionary; the action rebuilds it from the
 * locale submitted with the form. That keeps a single definition of what is valid while
 * letting the wording follow the page language.
 */

/** Exactly the `validation` slice of a dictionary. */
export type ContactMessages = {
  name: string
  phone: string
  email: string
  topic: string
  message: string
  consent: string
  /** Contains a `{max}` placeholder. */
  maxLength: string
}

/**
 * TODO(brief): confirm the phone format for the target market. This accepts a Polish
 * mobile or landline, optionally with the +48 prefix and any mix of spaces, dashes or
 * parentheses — nine significant digits.
 */
const PHONE_PATTERN = /^(?:\+?48)?[\s-]?(?:\d[\s\-()]?){9}$/

/**
 * Honeypot. A field no human fills in, hidden from assistive technology and from the
 * tab order. Bots submit every input they find, so a non-empty value here is the
 * cheapest spam signal available — and it costs a real visitor nothing, unlike a
 * captcha. Kept in the schema (not only in the action) so the contract is in one place.
 */
export const HONEYPOT_FIELD = 'company'

export function createContactSchema(messages: ContactMessages) {
  const tooLong = (max: number) => messages.maxLength.replace('{max}', String(max))

  return z.object({
    name: z
      .string()
      .trim()
      .min(1, { error: messages.name })
      .max(CONTACT_LIMITS.name, { error: tooLong(CONTACT_LIMITS.name) }),

    phone: z
      .union([z.literal(''), z.string().trim().regex(PHONE_PATTERN, { error: messages.phone })])
      .optional()
      .transform((value) => (value ? value : undefined)),

    email: z
      .union([z.literal(''), z.email({ error: messages.email })])
      .optional()
      .transform((value) => (value ? value : undefined)),

    // A choice, so an absent value means "not answered" and gets its own message
    // rather than Zod's default enum complaint.
    topic: z.enum(CONTACT_TOPICS, { error: messages.topic }),

    date: z
      .string()
      .trim()
      .max(CONTACT_LIMITS.date, { error: tooLong(CONTACT_LIMITS.date) })
      .optional(),
    location: z
      .string()
      .trim()
      .max(CONTACT_LIMITS.location, { error: tooLong(CONTACT_LIMITS.location) })
      .optional(),
    usage: z
      .string()
      .trim()
      .max(CONTACT_LIMITS.usage, { error: tooLong(CONTACT_LIMITS.usage) })
      .optional(),

    message: z
      .string()
      .trim()
      .min(CONTACT_LIMITS.messageMin, { error: messages.message })
      .max(CONTACT_LIMITS.message, { error: tooLong(CONTACT_LIMITS.message) }),

    consent: z.literal(true, { error: messages.consent }),

    [HONEYPOT_FIELD]: z.literal('', { error: 'spam' }).optional(),
  })
}

export type ContactSchema = ReturnType<typeof createContactSchema>

/** Validated, normalised request — what the delivery layer receives. */
export type ContactRequest = z.infer<ContactSchema>

export type ContactFieldErrors = Partial<Record<keyof ContactRequest, string[]>>

/**
 * Turn a Zod failure into the flat `field -> messages` map the form renders. Zod's own
 * flatten output is wider than our field union, hence the narrowing.
 */
export function toFieldErrors(error: z.ZodError<unknown>): ContactFieldErrors {
  return z.flattenError(error).fieldErrors as ContactFieldErrors
}
