// Every language the site speaks. Kurdish comes in all its main dialects, each
// in the script its speakers actually write. English stays at unprefixed URLs.
export const locales = [
  { code: 'en', name: 'English', dir: 'ltr', city: 'Amed' },
  { code: 'kmr', name: 'Kurdî (Kurmancî)', dir: 'ltr', city: 'Amed', kurdish: true },
  { code: 'ckb', name: 'کوردی (سۆرانی)', dir: 'rtl', city: 'ئامەد', kurdish: true },
  { code: 'sdh', name: 'کوردی (خوارین)', dir: 'rtl', city: 'ئامەد', kurdish: true },
  { code: 'zza', name: 'Kirmanckî (Zazakî)', dir: 'ltr', city: 'Amed', kurdish: true },
  { code: 'hac', name: 'هەورامی (گۆرانی)', dir: 'rtl', city: 'ئامەد', kurdish: true },
  { code: 'tr', name: 'Türkçe', dir: 'ltr', city: 'Diyarbakır' },
  { code: 'ar', name: 'العربية', dir: 'rtl', city: 'ديار بكر' },
  { code: 'fa', name: 'فارسی', dir: 'rtl', city: 'دیاربکر' },
  { code: 'es', name: 'Español', dir: 'ltr', city: 'Diyarbakır' },
  { code: 'fr', name: 'Français', dir: 'ltr', city: 'Diyarbakır' },
  { code: 'de', name: 'Deutsch', dir: 'ltr', city: 'Diyarbakır' },
  { code: 'pt', name: 'Português', dir: 'ltr', city: 'Diyarbakır' },
  { code: 'ru', name: 'Русский', dir: 'ltr', city: 'Диярбакыр' },
  { code: 'zh', name: '中文', dir: 'ltr', city: '迪亚巴克尔' },
  { code: 'hi', name: 'हिन्दी', dir: 'ltr', city: 'दियारबाकिर' },
  { code: 'ja', name: '日本語', dir: 'ltr', city: 'ディヤルバクル' }
] as const

// What Intl should format dates and numbers with. Dialects without their own
// locale data fall back to the nearest one that has it.
const intl: Record<string, string[]> = {
  en: ['en-GB'],
  kmr: ['ku', 'tr'],
  ckb: ['ckb'],
  sdh: ['sdh', 'ckb'],
  zza: ['zza', 'ku', 'tr'],
  hac: ['hac', 'ckb'],
  zh: ['zh-CN'],
  pt: ['pt-BR']
}
export const intlOf = (l: string): string[] => intl[l] ?? [l]

export type Locale = (typeof locales)[number]['code']
export const defaultLocale: Locale = 'en'
export const LOCALE_COOKIE = 'hhs-lang'

const codes = new Set<string>(locales.map(l => l.code))
export const isLocale = (s: string | undefined): s is Locale => !!s && codes.has(s)
export const localeInfo = (l: Locale) => locales.find(x => x.code === l)!

// Browsers say "ku" for Kurdish without a dialect, and "diq" for Zazaki.
const aliases: Record<string, Locale> = { ku: 'kmr', 'ku-latn': 'kmr', 'ku-arab': 'ckb', diq: 'zza', kiu: 'zza', zh: 'zh', pt: 'pt' }

/** The best supported locale for an Accept-Language header, if any. */
export function negotiate(header: string | null): Locale | null {
  if (!header) return null
  const tags = header
    .split(',')
    .map(part => {
      const [tag, ...params] = part.trim().toLowerCase().split(';')
      const q = params.map(p => p.trim()).find(p => p.startsWith('q='))
      return { tag, q: q ? Number(q.slice(2)) || 0 : 1 }
    })
    .filter(t => t.tag && t.q > 0)
    .sort((a, b) => b.q - a.q)
  for (const { tag } of tags) {
    if (aliases[tag]) return aliases[tag]
    if (isLocale(tag)) return tag
    const base = tag.split('-')[0]
    if (aliases[base]) return aliases[base]
    if (isLocale(base)) return base
  }
  return null
}

const untouched = /^\/(api|mcp|_next)(\/|$)|\.[a-z0-9]+(?:[?#]|$)/i

/** A site path in the given language. English and files keep their path. */
export function localize(lang: Locale, path: string): string {
  if (lang === defaultLocale || !path.startsWith('/') || path.startsWith('//') || untouched.test(path)) return path
  return path === '/' ? `/${lang}` : `/${lang}${path}`
}

/** The same page in another language, from a pathname as the browser sees it. */
export function switchPath(pathname: string, to: Locale): string {
  const parts = pathname.split('/')
  const rest = isLocale(parts[1]) ? '/' + parts.slice(2).join('/') : pathname
  return localize(to, rest === '' ? '/' : rest)
}
