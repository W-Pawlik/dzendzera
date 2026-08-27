import { describe, expect, it } from 'vitest'

import { CONTACT_TOPICS } from '@/data/contact'

import { locales } from './config'
import { dictionaryFor, dictionaryForUnknown, interpolate } from './dictionaries'

describe('dictionaryFor', () => {
  it.each(locales)('returns a dictionary for %s', (locale) => {
    expect(dictionaryFor(locale).meta.title).toBeTruthy()
  })
})

describe('dictionaryForUnknown', () => {
  it('resolves a known segment', () => {
    expect(dictionaryForUnknown('en', 'pl')).toBe(dictionaryFor('en'))
  })

  it('falls back for anything else', () => {
    expect(dictionaryForUnknown('de', 'pl')).toBe(dictionaryFor('pl'))
    expect(dictionaryForUnknown(undefined, 'pl')).toBe(dictionaryFor('pl'))
  })
})

describe('interpolate', () => {
  it('fills a placeholder', () => {
    expect(interpolate('Max {max} chars.', { max: 80 })).toBe('Max 80 chars.')
  })

  /** An unknown placeholder is left visible on purpose: silence would ship a gap. */
  it('leaves an unknown placeholder in place', () => {
    expect(interpolate('Hi {name}.', {})).toBe('Hi {name}.')
  })
})

/**
 * Key parity between data and copy. TypeScript cannot catch this: the keys in
 * `CONTACT_TOPICS` are plain strings as far as the dictionary type is concerned, so a
 * topic added to the data with no label would render an empty option.
 */
describe('data and copy parity', () => {
  it.each(locales)('%s has a label for every contact topic', (locale) => {
    const topics = dictionaryFor(locale).contact.topics

    for (const topic of CONTACT_TOPICS) {
      expect(topics[topic], `missing label for "${topic}"`).toBeTruthy()
    }
    expect(Object.keys(topics).sort()).toEqual([...CONTACT_TOPICS].sort())
  })
})
