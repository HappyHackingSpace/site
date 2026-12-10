'use client'

import Image from 'next/image'
import Link from '@/i18n/link'
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { LiveSnapshot } from '@/app/api/live/route'
import { useI18n } from '@/i18n/client'
import type { Dict } from '@/i18n/dict/en'
import { intlOf } from '@/i18n/locales'
import { fmt, rich } from '@/i18n/rich'

const POLL_MS = 30_000
const Ctx = createContext<{ data: LiveSnapshot | null; now: number }>({ data: null, now: 0 })

/** Polls /api/live and ticks a clock once a second for everything below it. */
export function LiveProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<LiveSnapshot | null>(null)
  const [now, setNow] = useState(0)
  useEffect(() => {
    const load = async () => {
      if (document.hidden) return
      const res = await fetch('/api/live', { cache: 'no-store' }).catch(() => null)
      if (res?.ok) setData(await res.json())
    }
    void load()
    const tick = setInterval(() => setNow(Date.now()), 1000)
    const poll = setInterval(load, POLL_MS)
    return () => {
      clearInterval(tick)
      clearInterval(poll)
    }
  }, [])
  return <Ctx.Provider value={{ data, now }}>{children}</Ctx.Provider>
}

export const useLive = () => useContext(Ctx)

type T = Dict['client']['live']

/** Time since `iso` in its largest whole unit, as "5m ago" or, from `span`, "5m". */
export function ago(t: T, iso: string | number, now: number, words: 'ago' | 'span' = 'ago') {
  const s = Math.max(1, Math.round((now - new Date(iso).getTime()) / 1000))
  const [n, unit] = s < 60 ? [s, 's'] as const : s < 3600 ? [Math.floor(s / 60), 'm'] as const : s < 86400 ? [Math.floor(s / 3600), 'h'] as const : [Math.floor(s / 86400), 'd'] as const
  return fmt(t[words][unit], { n })
}

function countdown(t: T, ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60
  return `${d ? `${fmt(t.countdownDays, { n: d })} ` : ''}${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

const clock = (lang: string, t: number) => new Intl.DateTimeFormat(intlOf(lang), { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(t)

const DOOR = {
  open: { dot: 'bg-go shadow-[0_0_12px_var(--color-go)]', text: 'openText' },
  closed: { dot: 'bg-stop', text: 'closedText' },
  unknown: { dot: 'border border-ash', text: 'unknownText' }
} as const

const day = (lang: string, t: number) => new Intl.DateTimeFormat(intlOf(lang), { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short' }).format(t)

export function DoorDot({ withLabel = true }: { withLabel?: boolean }) {
  const { data, now } = useLive()
  const { t: { live: t }, lang } = useI18n()
  const door = data?.door
  const live = door && !door.stale && door.state !== 'unknown'
  const d = DOOR[live ? door.state : 'unknown']
  const state = door && door.state !== 'unknown' ? t.door.states[door.state] : ''
  const label = !door || door.state === 'unknown'
    ? t.door.noSignal
    : door.stale
      ? door.since ? fmt(t.door.lastSeenOn, { state, day: day(lang, door.since) }) : fmt(t.door.lastSeen, { state })
      : door.since && now ? fmt(t.door.stateFor, { state, span: ago(t, door.since, now, 'span') }) : fmt(t.door.state, { state })
  return (
    <span className="inline-flex items-center gap-2" title={live ? t.door[d.text] : t.door.staleText}>
      <span className={`size-2 rounded-full ${d.dot} ${live && door.state === 'open' ? 'animate-pulse motion-reduce:animate-none' : ''}`} />
      {withLabel && <span>{label}</span>}
    </span>
  )
}

/** One line of live state: the door, local time, and what is on now or next. */
export function LiveLine() {
  const { data, now } = useLive()
  const { t: { live: t }, lang, city } = useI18n()
  if (!data || !now) return null
  const current = data.events.find(e => e.start <= now && e.end > now)
  const next = data.events.find(e => e.start > now)
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-pixel text-[12px] text-dust">
      <DoorDot />
      <span>{fmt(t.cityTime, { city, time: clock(lang, now) })}</span>
      {current ? (
        <Link href={`/events/${current.slug}`} className="text-flag hover:underline">
          {fmt(t.happeningNowTitle, { title: current.title })}
        </Link>
      ) : next ? (
        <Link href={`/events/${next.slug}`} className="hover:text-white">
          {rich(t.nextIn, { time: () => <span className="tabular-nums text-flag">{countdown(t, next.start - now)}</span> }, { title: next.title })}
        </Link>
      ) : null}
    </div>
  )
}

/** The org's GitHub activity, updating in place; new rows flash when they arrive. */
export function LiveFeed({ limit = 8 }: { limit?: number }) {
  const { data, now } = useLive()
  const t = useI18n().t.live
  const items = data?.activity.slice(0, limit) ?? []
  const known = useRef<Set<string> | null>(null)
  const [fresh, setFresh] = useState<Set<string>>(new Set())
  useEffect(() => {
    const ids = data?.activity.map(a => a.id) ?? []
    // The first load is not news; only rows that arrive after it flash.
    if (known.current) setFresh(new Set(ids.filter(id => !known.current!.has(id))))
    if (ids.length) known.current = new Set(ids)
  }, [data])
  return (
    <div>
      <p className="flex items-center gap-2 font-pixel text-[11px] text-ash">
        <span className="size-1.5 animate-pulse rounded-full bg-flag motion-reduce:animate-none" />
        {t.feedNote}
      </p>
      <ul className="mt-3 border-t border-white/[0.08]" aria-live="polite">
        {items.map(a => (
          <li key={a.id} className={`grid grid-cols-[28px_1fr_auto] items-center gap-3 border-b border-white/[0.08] py-2.5 ${fresh.has(a.id) ? 'animate-[flash_2s_ease-out]' : ''}`}>
            <Image src={a.avatar} alt="" width={28} height={28} className="rounded-full" unoptimized />
            <p className="min-w-0 truncate text-[15px]">
              {rich(t.line, {
                who: () => <span className="font-medium">{a.who}</span>,
                what: () => <span className="text-dust">{t.activity[a.what]}</span>,
                repo: () => <Link href={`/projects/${a.repo}`} className="hover:text-flag">{a.repo}</Link>
              })}
              {a.detail && <span className="text-ash">: {a.detail}</span>}
            </p>
            <span className="font-pixel text-[11px] tabular-nums text-ash">{now ? ago(t, a.at, now) : ''}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function StarCount() {
  const { data } = useLive()
  const { lang } = useI18n()
  return <span className="tabular-nums">{data?.stars.toLocaleString(intlOf(lang)) ?? '0'}</span>
}

const span = (t: T, ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60)
  return d ? fmt(t.spanDays, { d, h, m }) : fmt(t.spanHours, { h, m, s: s % 60 })
}

/** Counts down to an event, says when it is happening, and goes quiet once it is over. */
export function Countdown({ start, end }: { start: number; end: number }) {
  const { now } = useLive()
  const t = useI18n().t.live
  if (!now || now > end) return null
  const on = now >= start
  return (
    <p className={`font-dot text-[clamp(1.8rem,4vw,2.6rem)] font-black leading-none ${on ? 'text-flag' : 'text-mortar'}`}>
      {on ? t.happeningNow : fmt(t.countdown, { time: span(t, start - now) })}
    </p>
  )
}

/** The space at a glance: big readouts that all change on their own. */
export function NowBoard() {
  const { data, now } = useLive()
  const { t: { live: t }, lang, city } = useI18n()
  const current = data && now ? data.events.find(e => e.start <= now && e.end > now) : undefined
  const next = data && now ? data.events.find(e => e.start > now) : undefined
  const door = data?.door
  // An old report is history, not state: say so in the big number, keep the detail in the label.
  const doorText = !door || door.state === 'unknown' || door.stale ? t.board.noSignal : t.door.states[door.state]
  const doorLabel =
    door?.stale && door.since && door.state !== 'unknown'
      ? fmt(t.board.doorLastSeen, { state: t.door.states[door.state], day: day(lang, door.since) })
      : t.board.door
  const cells: { label: string; value: string; href?: string; hot?: boolean }[] = [
    { label: fmt(t.board.cityTime, { city }), value: now ? clock(lang, now) : '--:--:--' },
    { label: doorLabel, value: doorText, hot: door?.state === 'open' && !door.stale },
    current
      ? { label: t.happeningNow, value: current.title, href: `/events/${current.slug}`, hot: true }
      : { label: next ? next.title : t.board.nextEvent, value: next && now ? countdown(t, next.start - now) : '...', href: next && `/events/${next.slug}` },
    { label: t.board.stars, value: data ? String(data.stars) : '...', href: '/projects' }
  ]
  return (
    <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
      {cells.map(c => {
        const body = (
          <>
            <span className="block truncate font-pixel text-[11px] text-ash">{c.label}</span>
            <span className={`mt-3 block truncate font-dot text-[clamp(1.6rem,2.6vw,2.4rem)] font-black leading-none tabular-nums ${c.hot ? 'text-flag' : 'text-mortar'}`}>
              {c.value}
            </span>
          </>
        )
        return (
          <li key={c.label} className="bg-basalt">
            {c.href ? (
              <Link href={c.href} className="block p-6 hover:bg-white/[0.03]">
                {body}
              </Link>
            ) : (
              <div className="p-6">{body}</div>
            )}
          </li>
        )
      })}
    </ul>
  )
}

/** A red dot beside "Live" while the community is streaming. Renders nothing otherwise. */
export function OnAirDot() {
  const live = useLive().data?.stream?.live
  const t = useI18n().t.live
  if (!live) return null
  return <span className="ms-1.5 inline-block size-1.5 animate-pulse rounded-full bg-stop align-middle motion-reduce:animate-none" aria-label={t.stream.streaming} />
}

/** The stream's state in words, for the Live page. */
export function OnAirStatus() {
  const { data, now } = useLive()
  const t = useI18n().t.live
  const s = data?.stream
  if (!s) return <span className="text-ash">{t.stream.checking}</span>
  if (!s.live) return <span className="text-ash">{t.stream.offAir}</span>
  const parts = [
    s.title ? fmt(t.stream.onAirTitle, { title: s.title }) : t.stream.onAir,
    s.viewers > 0 && fmt(t.stream.watching, { n: s.viewers }),
    s.startedAt && now && fmt(t.stream.started, { ago: ago(t, s.startedAt, now) })
  ]
  return <span className="text-stop">{parts.filter(Boolean).join(', ')}</span>
}
