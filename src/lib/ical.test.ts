import { describe, expect, it } from 'vitest'
import { escapeText, fold, stamp, weeklyRRule } from './ical'

const octets = (s: string) => new TextEncoder().encode(s).length

describe('ical', () => {
  it('escapes semicolons, commas, backslashes and newlines', () => {
    expect(escapeText('a;b,c\\d\ne')).toBe('a\;b\\,c\\\\d\\ne')
  })

  it('folds by octets, so multibyte text stays within 75 bytes a line', () => {
    const lines = fold('DESCRIPTION:' + 'ğüşıöç'.repeat(40)).split('\r\n')
    expect(lines.length).toBeGreaterThan(1)
    for (const l of lines) expect(octets(l)).toBeLessThanOrEqual(75)
    expect(lines.map((l, i) => (i ? l.slice(1) : l)).join('')).toBe('DESCRIPTION:' + 'ğüşıöç'.repeat(40))
  })

  it('leaves short lines alone', () => {
    expect(fold('SUMMARY:HHS Weekly')).toBe('SUMMARY:HHS Weekly')
  })

  it('formats UTC timestamps', () => {
    expect(stamp(new Date('2026-12-15T16:00:00.123Z'))).toBe('20261215T160000Z')
  })

  it('builds weekly RRULE with optional UTC UNTIL bound', () => {
    expect(weeklyRRule(null)).toBe('RRULE:FREQ=WEEKLY')
    expect(weeklyRRule(new Date('2027-04-28T23:59:59+03:00'))).toBe('RRULE:FREQ=WEEKLY;UNTIL=20270428T205959Z')
  })
})
