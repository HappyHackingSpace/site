import { describe, expect, it } from 'vitest'
import { decode, encode } from './ita2'

describe('ITA2 tape', () => {
  it('round-trips letters, figures and the shifts between them', () => {
    const text = 'NEXT MEETUP 14.12.2026 19:00 T4P3 N3V3R L13S'
    expect(decode(encode(text).map(f => f.bits))).toBe(text)
  })
})
