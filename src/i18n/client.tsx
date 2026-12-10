'use client'

import { useRouter as useNextRouter } from 'next/navigation'
import { createContext, useContext, useMemo } from 'react'
import type { Dict } from './dict/en'
import { localeInfo, localize, type Locale } from './locales'

type Ctx = { lang: Locale; t: Dict['client'] }
const I18n = createContext<Ctx | null>(null)

export function I18nProvider({ lang, t, children }: Ctx & { children: React.ReactNode }) {
  return <I18n.Provider value={{ lang, t }}>{children}</I18n.Provider>
}

export function useI18n() {
  const ctx = useContext(I18n)
  if (!ctx) throw new Error('useI18n outside I18nProvider')
  const { lang, t } = ctx
  return { lang, t, city: localeInfo(lang).city, href: (p: string) => localize(lang, p) }
}

/** next/navigation's router, keeping the reader in their language. */
export function useRouter() {
  const router = useNextRouter()
  const { lang } = useI18n()
  // Stable across renders: effects list the router as a dependency, and a new
  // object every second (the live clock re-renders) would restart them.
  return useMemo(
    () => ({ ...router, push: (p: string) => router.push(localize(lang, p)), replace: (p: string) => router.replace(localize(lang, p)) }),
    [router, lang]
  )
}
