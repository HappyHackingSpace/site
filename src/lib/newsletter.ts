// Spam defences carried over from the previous site's signup.
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const isValidEmail = (email: unknown): email is string => typeof email === 'string' && email.length <= 254 && EMAIL.test(email)

export function isGibberishName(name: unknown) {
  if (typeof name !== 'string') return true
  const t = name.trim()
  if ([...t].length < 2) return true
  if (t.length > 30 && !t.includes(' ')) return true
  // The vowel checks read Latin letters with accents removed, so Rêbîn and Şîlan
  // pass. Names written in another script, like Sorani or Arabic, skip them.
  const letters = t.normalize('NFD').replace(/\p{M}/gu, '').replace(/ı/g, 'i').replace(/[^a-z]/gi, '')
  if (!letters) return !/\p{L}/u.test(t)
  if (!/[aeiouy]/i.test(letters)) return true
  if (letters.length >= 6 && (letters.match(/[aeiouy]/gi)?.length ?? 0) / letters.length < 0.15) return true
  const mid = letters.slice(1, -1)
  return letters.length >= 4 && (mid.match(/[A-Z]/g)?.length ?? 0) / mid.length > 0.5
}

// Gmail ignores dots and +tags, so one person cannot sign up many times.
export function normalizeEmail(email: string) {
  const [local, domain] = email.split('@')
  return domain?.toLowerCase() === 'gmail.com' ? `${local.split('+')[0].replace(/\./g, '')}@gmail.com` : email
}

const WINDOW = 10 * 60_000
const MAX = 3
const hits = new Map<string, { n: number; since: number }>()

export function rateLimited(key: string, now = Date.now()) {
  if (hits.size > 10_000) for (const [k, v] of hits) if (now - v.since > WINDOW) hits.delete(k)
  const e = hits.get(key)
  if (!e || now - e.since > WINDOW) {
    hits.set(key, { n: 1, since: now })
    return false
  }
  return ++e.n > MAX
}
