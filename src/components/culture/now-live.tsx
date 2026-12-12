'use client'

import Link from '@/i18n/link'
import { useLive } from '@/components/live/live'

type Labels = { door: string; open: string; closed: string; unknown: string; next: string; none: string; merges: string; flag: string; caption: string }

/** Today, with nothing simulated: the door, the next event and what members merged, from the live feed. */
export function NowLive({ merges, labels }: { merges: number; labels: Labels }) {
  const { data: live } = useLive()
  const door = live?.door
  const state = door && !door.stale && door.state !== 'unknown' ? door.state : 'unknown'
  const next = live?.events[0]
  const lamp = state === 'open' ? 'bg-flag shadow-[0_0_18px_rgba(255,216,43,0.8)]' : state === 'closed' ? 'bg-white/30' : 'bg-white/10'
  return (
    <figure>
      <dl className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-3">
        <div className="bg-basalt p-5">
          <dt className="font-pixel text-[11px] text-ash">{labels.door}</dt>
          <dd className="mt-3 flex items-center gap-3 text-2xl text-white">
            <span className={`size-3 ${lamp}`} aria-hidden />
            {labels[state]}
          </dd>
        </div>
        <div className="bg-basalt p-5">
          <dt className="font-pixel text-[11px] text-ash">{labels.next}</dt>
          <dd className="mt-3 text-lg leading-snug text-white">
            {next ? (
              <Link href={`/events/${next.slug}`} className="hover:text-flag">
                {next.title}
              </Link>
            ) : (
              labels.none
            )}
          </dd>
        </div>
        <div className="bg-basalt p-5">
          <dt className="font-pixel text-[11px] text-ash">{labels.merges}</dt>
          <dd className="mt-3 font-dot text-5xl leading-none text-flag">{merges}</dd>
        </div>
      </dl>
      <p className="mt-4 font-pixel text-[12px] text-ash">{labels.flag}</p>
      <figcaption className="mt-4 max-w-xl text-sm text-dust">{labels.caption}</figcaption>
    </figure>
  )
}
