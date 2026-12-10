'use client'

import Link from '@/i18n/link'
import { useEffect, useState } from 'react'
import { useI18n } from '@/i18n/client'
import { fmt } from '@/i18n/rich'

type Hit = { title: string; detail: string; href: string }

/** Searches titles and descriptions of every event, past and upcoming. */
export function EventSearch() {
  const { t, lang } = useI18n()
  const [q, setQ] = useState('')
  const [hits, setHits] = useState<Hit[] | null>(null)
  useEffect(() => {
    if (q.trim().length < 2) return
    const ctl = new AbortController()
    const t = setTimeout(() => {
      fetch(`/api/search?kind=event&lang=${lang}&q=${encodeURIComponent(q)}`, { signal: ctl.signal })
        .then(r => r.json())
        .then((d: { hits: Hit[] }) => setHits(d.hits))
        .catch(() => {})
    }, 200)
    return () => {
      clearTimeout(t)
      ctl.abort()
    }
  }, [q])
  const shown = q.trim().length < 2 ? null : hits
  return (
    <div className="max-w-2xl">
      <label className="flex items-center gap-3 rounded-lg border border-white/15 px-4 py-3 focus-within:border-flag">
        <span className="font-pixel text-[13px] text-flag" aria-hidden>
          grep
        </span>
        <input
          type="search"
          value={q}
          onChange={e => setQ(e.target.value)}
          placeholder="docker, AMA, Kodlama, TRT…"
          aria-label={t.events.search.label}
          className="w-full bg-transparent outline-none placeholder:text-ash"
        />
      </label>
      {shown && (
        <ul className="mt-2 border-t border-white/[0.08]" aria-live="polite">
          {shown.length === 0 && <li className="py-3 text-dust">{fmt(t.events.search.noHits, { q })}</li>}
          {shown.map(h => (
            <li key={h.href} className="border-b border-white/[0.08]">
              <Link href={h.href} className="group grid grid-cols-[1fr_auto] gap-4 py-2.5">
                <span className="group-hover:text-flag">{h.title}</span>
                <span className="font-pixel text-[11px] text-ash">{h.detail}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
