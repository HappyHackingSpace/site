import { describe, expect, it } from 'vitest'
import { isGibberishName, isValidEmail, normalizeEmail, rateLimited } from './newsletter'

describe('newsletter signup checks', () => {
  it('accepts real names and rejects keyboard mash', () => {
    expect(isGibberishName('Ayşe Yılmaz')).toBe(false)
    expect(isGibberishName('xkcdqwrtz')).toBe(true)
    expect(isGibberishName('a')).toBe(true)
  })

  it('validates email addresses', () => {
    expect(isValidEmail('hi@happyhacking.space')).toBe(true)
    expect(isValidEmail('not an email')).toBe(false)
  })

  it('folds Gmail aliases into one address', () => {
    expect(normalizeEmail('a.b+news@gmail.com')).toBe('ab@gmail.com')
    expect(normalizeEmail('a.b+news@example.com')).toBe('a.b+news@example.com')
  })

  it('allows three tries per address in ten minutes', () => {
    const t = 1_000_000
    expect([1, 2, 3, 4].map(() => rateLimited('ip-test', t))).toEqual([false, false, false, true])
    expect(rateLimited('ip-test', t + 11 * 60_000)).toBe(false)
  })
})
