import { lang as rootLang } from 'next/root-params'
import { cache } from 'react'
import type { Dict } from './dict/en'
import { defaultLocale, isLocale, localeInfo, localize, type Locale } from './locales'

type Partial<T> = { [K in keyof T]?: T[K] extends string ? string : Partial<T[K]> }
export type PartialDict = Partial<Dict>

const load: Record<Locale, () => Promise<{ default: PartialDict }>> = {
  en: () => import('./dict/en'),
  kmr: () => import('./dict/kmr'),
  ckb: () => import('./dict/ckb'),
  sdh: () => import('./dict/sdh'),
  zza: () => import('./dict/zza'),
  hac: () => import('./dict/hac'),
  tr: () => import('./dict/tr'),
  ar: () => import('./dict/ar'),
  fa: () => import('./dict/fa'),
  es: () => import('./dict/es'),
  fr: () => import('./dict/fr'),
  de: () => import('./dict/de'),
  pt: () => import('./dict/pt'),
  ru: () => import('./dict/ru'),
  zh: () => import('./dict/zh'),
  hi: () => import('./dict/hi'),
  ja: () => import('./dict/ja')
}

// A translation may lag behind the English text; missing strings fall back to English.
function merge<T>(base: T, over: unknown): T {
  if (typeof over === 'string') return (over || base) as T
  if (!over || typeof over !== 'object' || typeof base !== 'object' || base === null) return base
  const out: Record<string, unknown> = { ...(base as Record<string, unknown>) }
  for (const k of Object.keys(out)) out[k] = merge(out[k], (over as Record<string, unknown>)[k])
  return out as T
}

export const getDict = cache(async (l: Locale): Promise<Dict> => {
  const en = (await load.en()).default as Dict
  return l === defaultLocale ? en : merge(en, (await load[l]()).default)
})

/**
 * Builds every page of a long list in English only; other languages build the
 * first and render the rest on first visit, which keeps builds from multiplying
 * by the number of languages.
 */
export async function prebuild<T>(all: T[]): Promise<T[]> {
  return (await getLocale()) === defaultLocale ? all : all.slice(0, 1)
}

export async function getLocale(): Promise<Locale> {
  const l = await rootLang()
  return isLocale(l) ? l : defaultLocale
}

/** The current language, its strings, and a path helper, for any server component. */
export async function getT() {
  const lang = await getLocale()
  const t = await getDict(lang)
  return { lang, t, city: localeInfo(lang).city, href: (p: string) => localize(lang, p) }
}
