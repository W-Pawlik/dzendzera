import type { Dictionary } from '../dictionaries'

/**
 * Secondary-language copy, typed against the main dictionary: a missing key is a compile
 * error. A **bad** translation is not, so this file is reviewed by a human.
 *
 * Not a word-for-word translation — the same thought said in English. Proper nouns,
 * brand names and technical service names stay as they are.
 *
 * TODO(brief): replace the placeholders, same as in pl.ts.
 */
export const en: Dictionary = {
  meta: {
    title: 'TODO(brief): Company name — what it does',
    description: 'TODO(brief): one sentence: what the company does, for whom, where.',
  },

  common: {
    skipToContent: 'Skip to content',
    from: 'from',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    openingHours: 'Opening hours',
    languageSwitcher: 'Change language',
  },

  nav: {
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    items: {
      offer: 'TODO(brief): Services',
      about: 'TODO(brief): About',
      contact: 'Contact',
    },
    cta: 'TODO(brand): CTA from the phrase bank',
  },

  footer: {
    navTitle: 'Site',
    contactTitle: 'Contact',
    rights: 'All rights reserved.',
  },

  home: {
    label: 'Skeleton',
    headline: ['The template is ready.', 'The content is not.'],
    body: 'Fill in the brief and the visual direction, then specify sections one by one. Procedure: .agents/11-bootstrap.md.',
    cta: 'Open the design system',
  },

  notFound: {
    label: '404',
    headline: 'That page does not exist.',
    body: 'The address may have changed, or contain a typo.',
    cta: 'Back to the home page',
  },

  errorPage: {
    label: 'Error',
    headline: 'Something failed to load.',
    body: 'Try again. If that does not help, call us — we pick up.',
    cta: 'Try again',
  },

  contact: {
    label: 'Contact',
    headline: ['TODO(brief): contact', 'section headline'],
    intro: 'TODO(brief): one sentence about what happens after the form is sent.',
    submit: 'TODO(brand): form CTA',
    submitting: 'Sending...',
    optional: 'optional',
    note: 'No obligation.',
    successTitle: 'Thank you.',
    successBody: 'TODO(brief): who will get back in touch, and when.',
    errorTitle: 'The message did not go through.',
    errorBody: 'Try again, or call us — that is the fastest route.',
    consent: 'TODO(brief): data processing consent wording.',
    fields: {
      name: 'Full name',
      phone: 'Phone',
      email: 'Email',
      topic: 'Topic',
      message: 'How can we help?',
    },
    topics: {
      general: 'TODO(brief): general question',
      offer: 'TODO(brief): quote',
      service: 'TODO(brief): book a service',
    },
  },

  validation: {
    name: 'Enter your full name.',
    phone: 'Enter a phone number (9 digits).',
    email: 'Enter a valid email address.',
    topic: 'Pick a topic.',
    message: 'Write a few words about it.',
    consent: 'We need your consent to get back to you.',
    maxLength: 'Maximum {max} characters.',
  },
}
