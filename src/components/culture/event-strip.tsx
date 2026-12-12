'use client'

import { useState } from 'react'
import Link from '@/i18n/link'

export type StripEvent = { slug: string; title: string; date: string; year: number; kind: Kind }
type Kind = 'weekly' | 'workshops' | 'amas' | 'hackathons' | 'events'

const TONE: Record<Kind, string> = {
  weekly: 'bg-white/25',
  events: 'bg-white/55',
  workshops: 'bg-flag/50',
  amas: 'bg-white',
  hackathons: 'bg-flag'
}

/** Every event since the first, one square each, oldest first, grouped by year. */
export function EventStrip({ events, labels }: { events: StripEvent[]; labels: { caption: string } & Record<Kind, string> }) {
  const [hover, setHover] = useState<StripEvent | null>(null)
  const years = [...new Set(events.map(e => e.year))]
  return (
    <figure className="rounded-xl border border-white/10 bg-void p-6">
      <div className="space-y-4">
        {years.map(y => (
          <div key={y} className="flex gap-4">
            <span className="w-10 shrink-0 font-pixel text-[11px] text-ash">{y}</span>
            <ol className="flex flex-wrap gap-1">
              {events
                .filter(e => e.year === y)
                .map(e => (
                  <li key={e.slug + e.date}>
                    <Link
                      href={`/events/${e.slug}`}
                      onMouseEnter={() => setHover(e)}
                      onFocus={() => setHover(e)}
                      onMouseLeave={() => setHover(null)}
                      aria-label={`${e.date}, ${e.title}`}
                      className={`block size-2.5 ${TONE[e.kind]} outline-offset-2 hover:scale-150 focus-visible:scale-150`}
                    />
                  </li>
                ))}
            </ol>
          </div>
        ))}
      </div>
      <p className="mt-5 min-h-10 text-sm text-white" aria-live="polite">
        {hover && (
          <>
            <span className="font-pixel text-[11px] text-ash">{hover.date}</span> {hover.title}
          </>
        )}
      </p>
      <ul className="mt-2 flex flex-wrap gap-x-5 gap-y-2 text-[13px] text-dust">
        {(Object.keys(TONE) as Kind[]).map(k => (
          <li key={k} className="flex items-center gap-2">
            <span className={`size-2.5 ${TONE[k]}`} aria-hidden />
            {labels[k]}
          </li>
        ))}
      </ul>
      <figcaption className="mt-5 max-w-md text-sm text-dust">{labels.caption}</figcaption>
    </figure>
  )
}
