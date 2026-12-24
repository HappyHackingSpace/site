// RFC 5545 helpers for the events feed.

export const stamp = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

export const weeklyRRule = (until: Date | null) =>
  until ? `RRULE:FREQ=WEEKLY;UNTIL=${stamp(until)}` : 'RRULE:FREQ=WEEKLY'

export const escapeText = (s: string) =>
  s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n')

// Lines are limited to 75 octets, not characters: Turkish and Kurdish letters
// take two bytes in UTF-8, so folding by characters overflows the limit.
export function fold(line: string): string {
  const bytes = (c: string) => new TextEncoder().encode(c).length
  const out: string[] = []
  let current = ''
  let size = 0
  for (const c of line) {
    const limit = out.length === 0 ? 75 : 74
    if (size + bytes(c) > limit) {
      out.push(current)
      current = ''
      size = 0
    }
    current += c
    size += bytes(c)
  }
  out.push(current)
  return out.join('\r\n ')
}
