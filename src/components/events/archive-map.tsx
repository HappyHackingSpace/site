'use client'

import Image from 'next/image'
import Link from '@/i18n/link'
import { useState } from 'react'
import { useI18n } from '@/i18n/client'
import { fmt } from '@/i18n/rich'

export type ArchiveEvent = { slug: string; title: string; date: string; place: string; year: number; week: number; photo: string | null }

/**
 * Every past event as a lit cell: one row per year, one column per week.
 * Hovering or focusing a week shows what happened in it.
 */
export function ArchiveMap({ events }: { events: ArchiveEvent[] }) {
  const { t } = useI18n()
  const years = [...new Set(events.map(e => e.year))].sort((a, b) => b - a)
  const byCell = new Map<string, ArchiveEvent[]>()
  for (const e of events) byCell.set(`${e.year}-${e.week}`, [...(byCell.get(`${e.year}-${e.week}`) ?? []), e])
  const [active, setActive] = useState<string | null>(() => {
    const latest = events[0]
    return latest ? `${latest.year}-${latest.week}` : null
  })
  const shown = active ? byCell.get(active) ?? [] : []

  return (
    <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1fr_20rem]">
      <div className="relative overflow-x-auto pb-2">
        <div className="min-w-[760px]">
          {years.map(y => {
            const count = events.filter(e => e.year === y).length
            return (
              <div key={y} className="flex items-center gap-3 py-[3px]">
                <span className="w-24 shrink-0 font-pixel text-[11px] text-ash">
                  <span className="text-mortar">{y}</span> {count}
                </span>
                <div className="grid flex-1 grid-cols-[repeat(53,minmax(0,1fr))] gap-[3px]">
                  {Array.from({ length: 53 }, (_, w) => {
                    const key = `${y}-${w}`
                    const list = byCell.get(key)
                    if (!list) return <span key={w} className="aspect-square rounded-[2px] bg-white/[0.04]" />
                    return (
                      <Link
                        key={w}
                        href={`/events/${list[0].slug}`}
                        aria-label={fmt(t.events.archive.cell, { titles: list.map(e => e.title).join(', '), week: w + 1, year: y })}
                        onPointerEnter={() => setActive(key)}
                        onFocus={() => setActive(key)}
                        className={`aspect-square rounded-[2px] transition-transform hover:scale-150 focus-visible:scale-150 ${
                          active === key ? 'bg-white' : list.length > 1 ? 'bg-flag' : 'bg-flag/60'
                        }`}
                      />
                    )
                  })}
                </div>
              </div>
            )
          })}
          <div className="mt-2 flex gap-3">
            <span className="w-24 shrink-0" />
            <div className="flex flex-1 justify-between font-pixel text-[10px] text-ash">
              {Object.entries(t.events.archive.months).map(([k, m]) => (
                <span key={k}>{m}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="h-fit min-h-40 overflow-hidden rounded-xl border border-white/10 bg-void p-5" aria-live="polite">
        {shown[0]?.photo && (
          // The week's poster or photo, so scrubbing the map feels like flipping through the archive.
          <Image key={shown[0].photo} src={shown[0].photo} alt="" width={640} height={360} className="-mx-5 -mt-5 mb-5 aspect-video w-[calc(100%+2.5rem)] max-w-none rounded-t-xl object-cover" />
        )}
        {shown.length ? (
          <ul className="space-y-4">
            {shown.map(e => (
              <li key={e.slug}>
                <p className="font-pixel text-[11px] text-flag">{e.date}</p>
                <Link href={`/events/${e.slug}`} className="text-lg font-medium leading-snug hover:text-flag">
                  {e.title}
                </Link>
                <p className="text-sm text-ash">{e.place}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="font-pixel text-[11px] text-ash">{t.events.archive.empty}</p>
        )}
      </div>
    </div>
  )
}
