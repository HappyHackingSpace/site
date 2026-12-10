'use client'

import { useRouter as useNextRouter } from 'next/navigation'
import { createContext, useContext } from 'react'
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
  const { href } = useI18n()
  return { ...router, push: (p: string) => router.push(href(p)), replace: (p: string) => router.replace(href(p)) }
}
