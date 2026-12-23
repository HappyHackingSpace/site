import { describe, expect, it } from 'vitest'
import { isWinter, namedTheme, seasonTheme } from './season'

describe('isWinter', () => {
  it('is true from December through February', () => {
    expect(isWinter(new Date(2026, 11, 1))).toBe(true)
    expect(isWinter(new Date(2027, 0, 15))).toBe(true)
    expect(isWinter(new Date(2027, 1, 28, 23, 59))).toBe(true)
  })
  it('is false the rest of the year', () => {
    expect(isWinter(new Date(2026, 10, 30, 23, 59))).toBe(false)
    expect(isWinter(new Date(2027, 2, 1))).toBe(false)
    expect(isWinter(new Date(2027, 6, 1))).toBe(false)
  })
})

describe('seasonTheme', () => {
  it('follows the calendar', () => {
    expect(seasonTheme(new Date(2027, 0, 15))).toBe('winter')
    expect(seasonTheme(new Date(2027, 6, 1))).toBe('summer')
    expect(seasonTheme(new Date(2027, 3, 1))).toBe('spring')
    expect(seasonTheme(new Date(2027, 9, 1))).toBe('autumn')
  })
})

describe('namedTheme', () => {
  it('reads a theme from a link', () => {
    expect(namedTheme('winter')).toBe('winter')
    expect(namedTheme('spring')).toBe('spring')
    expect(namedTheme('summer')).toBe('summer')
    expect(namedTheme('main')).toBe('main')
    expect(namedTheme('none')).toBe('main')
  })
  it('ignores anything else', () => {
    expect(namedTheme('monsoon')).toBeNull()
    expect(namedTheme(null)).toBeNull()
  })
})
