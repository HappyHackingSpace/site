'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useRef, useState } from 'react'
import { useI18n } from '@/i18n/client'
import { LOCALE_COOKIE, locales, switchPath, type Locale } from '@/i18n/locales'

const kurdish = locales.filter(l => 'kurdish' in l)
const others = locales.filter(l => !('kurdish' in l))

// The choice is remembered so the browser's language never overrides it again.
function go(path: string, to: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${to}; path=/; max-age=31536000; samesite=lax`
  window.location.assign(switchPath(path, to))
}

export function LanguagePicker({ className = '' }: { className?: string }) {
  const { lang, t } = useI18n()
  const path = usePathname()
  const [open, setOpen] = useState(false)
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const close = (e: MouseEvent | KeyboardEvent) => {
      if (e instanceof KeyboardEvent ? e.key === 'Escape' : !box.current?.contains(e.target as Node)) setOpen(false)
    }
    window.addEventListener('mousedown', close)
    window.addEventListener('keydown', close)
    return () => {
      window.removeEventListener('mousedown', close)
      window.removeEventListener('keydown', close)
    }
  }, [open])

  const pick = (to: Locale) => go(path, to)
  const item = (l: (typeof locales)[number]) => (
    <li key={l.code}>
      <button
        type="button"
        lang={l.code}
        dir={l.dir}
        onClick={() => pick(l.code)}
        aria-current={l.code === lang ? 'true' : undefined}
        className={`w-full rounded px-2 py-1.5 text-start hover:bg-white/10 ${l.code === lang ? 'text-flag' : 'text-mortar'}`}
      >
        {l.name}
      </button>
    </li>
  )

  return (
    <div ref={box} className={`relative ${className}`}>
      <button
        type="button"
        aria-expanded={open}
        aria-label={t.nav.language}
        onClick={() => setOpen(o => !o)}
        className="font-pixel text-[12px] uppercase text-dust hover:text-flag"
      >
        {lang}
      </button>
      {open && (
        <div className="absolute end-0 top-full z-50 mt-3 w-64 rounded-lg border border-white/15 bg-basalt/95 p-2 text-sm shadow-2xl backdrop-blur-md">
          <ul>{others.slice(0, 1).map(item)}</ul>
          <p className="mt-2 px-2 font-pixel text-[11px] text-flag/70">Kurdî · کوردی</p>
          <ul>{kurdish.map(item)}</ul>
          <ul className="mt-2 grid grid-cols-2 border-t border-white/10 pt-2">{others.slice(1).map(item)}</ul>
        </div>
      )}
    </div>
  )
}
