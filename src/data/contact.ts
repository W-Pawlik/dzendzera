/**
 * Shape of the contact form, minus every word.
 *
 * TODO(brief): replace these topics with the ones the business actually needs. Each key
 * must have a label in every dictionary — `dictionaries.test.ts` fails otherwise, which
 * is the only mechanism that catches a topic nobody translated.
 *
 * Keys stay in English: they travel in the form payload and in the notification email.
 */
export const CONTACT_TOPICS = ['general', 'offer', 'service'] as const

export type ContactTopic = (typeof CONTACT_TOPICS)[number]

/** Field length limits. Shared by the client schema and the server re-validation. */
export const CONTACT_LIMITS = {
  name: 60,
  message: 800,
  /** Low on purpose: the bar for "wrote something useful" is a sentence, not an essay. */
  messageMin: 5,
} as const
