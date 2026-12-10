'use client'

import Image from 'next/image'
import Link from '@/i18n/link'
import { createContext, useContext, useEffect, useRef, useState } from 'react'
import type { LiveSnapshot } from '@/app/api/live/route'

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

export function ago(iso: string | number, now: number) {
  const s = Math.max(1, Math.round((now - new Date(iso).getTime()) / 1000))
  if (s < 60) return `${s}s ago`
  if (s < 3600) return `${Math.floor(s / 60)}m ago`
  if (s < 86400) return `${Math.floor(s / 3600)}h ago`
  return `${Math.floor(s / 86400)}d ago`
}

function countdown(ms: number) {
  const s = Math.max(0, Math.floor(ms / 1000))
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60
  return `${d ? `${d}d ` : ''}${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
}

const clock = (t: number) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', second: '2-digit' }).format(t)

const DOOR = {
  open: { label: 'door open', dot: 'bg-go shadow-[0_0_12px_var(--color-go)]', text: 'Someone is in the space right now.' },
  closed: { label: 'door closed', dot: 'bg-stop', text: 'Nobody is in the space right now.' },
  unknown: { label: 'door unknown', dot: 'border border-ash', text: 'The door sensor is not reporting.' }
}

const day = (t: number) => new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', day: 'numeric', month: 'short' }).format(t)

export function DoorDot({ withLabel = true }: { withLabel?: boolean }) {
  const { data, now } = useLive()
  const door = data?.door
  const live = door && !door.stale && door.state !== 'unknown'
  const d = DOOR[live ? door.state : 'unknown']
  const label = !door || door.state === 'unknown'
    ? 'door: no signal'
    : door.stale
      ? `door: last seen ${door.state}${door.since ? ` on ${day(door.since)}` : ''}`
      : `door ${door.state}${door.since && now ? `, ${ago(door.since, now).replace(' ago', '')}` : ''}`
  return (
    <span className="inline-flex items-center gap-2" title={live ? d.text : 'The door sensor has not reported recently.'}>
      <span className={`size-2 rounded-full ${d.dot} ${live && door.state === 'open' ? 'animate-pulse motion-reduce:animate-none' : ''}`} />
      {withLabel && <span>{label}</span>}
    </span>
  )
}

/** One line of live state: the door, local time, and what is on now or next. */
export function LiveLine() {
  const { data, now } = useLive()
  if (!data || !now) return null
  const current = data.events.find(e => e.start <= now && e.end > now)
  const next = data.events.find(e => e.start > now)
  return (
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-pixel text-[12px] text-dust">
      <DoorDot />
      <span>diyarbakır {clock(now)}</span>
      {current ? (
        <Link href={`/events/${current.slug}`} className="text-flag hover:underline">
          happening now: {current.title}
        </Link>
      ) : next ? (
        <Link href={`/events/${next.slug}`} className="hover:text-white">
          {next.title} in <span className="tabular-nums text-flag">{countdown(next.start - now)}</span>
        </Link>
      ) : null}
    </div>
  )
}

/** The org's GitHub activity, updating in place; new rows flash when they arrive. */
export function LiveFeed({ limit = 8 }: { limit?: number }) {
  const { data, now } = useLive()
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
        live from github, refreshes every 30s
      </p>
      <ul className="mt-3 border-t border-white/[0.08]" aria-live="polite">
        {items.map(a => (
          <li key={a.id} className={`grid grid-cols-[28px_1fr_auto] items-center gap-3 border-b border-white/[0.08] py-2.5 ${fresh.has(a.id) ? 'animate-[flash_2s_ease-out]' : ''}`}>
            <Image src={a.avatar} alt="" width={28} height={28} className="rounded-full" unoptimized />
            <p className="min-w-0 truncate text-[15px]">
              <span className="font-medium">{a.who}</span> <span className="text-dust">{a.what}</span>{' '}
              <Link href={`/projects/${a.repo}`} className="hover:text-flag">{a.repo}</Link>
              {a.detail && <span className="text-ash">: {a.detail}</span>}
            </p>
            <span className="font-pixel text-[11px] tabular-nums text-ash">{now ? ago(a.at, now) : ''}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function StarCount() {
  const { data } = useLive()
  return <span className="tabular-nums">{data?.stars.toLocaleString('en') ?? '0'}</span>
}

const span = (ms: number) => {
  const s = Math.max(0, Math.floor(ms / 1000))
  const d = Math.floor(s / 86400), h = Math.floor((s % 86400) / 3600), m = Math.floor((s % 3600) / 60)
  return d ? `${d}d ${h}h ${m}m` : `${h}h ${m}m ${s % 60}s`
}

/** Counts down to an event, says when it is happening, and goes quiet once it is over. */
export function Countdown({ start, end }: { start: number; end: number }) {
  const { now } = useLive()
  if (!now || now > end) return null
  const on = now >= start
  return (
    <p className={`font-dot text-[clamp(1.8rem,4vw,2.6rem)] font-black leading-none ${on ? 'text-flag' : 'text-mortar'}`}>
      {on ? 'happening now' : `T-${span(start - now)}`}
    </p>
  )
}

/** The space at a glance: big readouts that all change on their own. */
export function NowBoard() {
  const { data, now } = useLive()
  const current = data && now ? data.events.find(e => e.start <= now && e.end > now) : undefined
  const next = data && now ? data.events.find(e => e.start > now) : undefined
  const door = data?.door
  // An old report is history, not state: say so in the big number, keep the detail in the label.
  const doorText = !door || door.state === 'unknown' || door.stale ? 'no signal' : door.state
  const doorLabel = door?.stale && door.since ? `door, last seen ${door.state} ${day(door.since)}` : 'door'
  const cells: { label: string; value: string; href?: string; hot?: boolean }[] = [
    { label: 'diyarbakır time', value: now ? clock(now) : '--:--:--' },
    { label: doorLabel, value: doorText, hot: door?.state === 'open' && !door.stale },
    current
      ? { label: 'happening now', value: current.title, href: `/events/${current.slug}`, hot: true }
      : { label: next ? next.title : 'next event', value: next && now ? countdown(next.start - now) : '...', href: next && `/events/${next.slug}` },
    { label: 'stars, all repos', value: data ? String(data.stars) : '...', href: '/projects' }
  ]
  return (
    <ul className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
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
  if (!live) return null
  return <span className="ml-1.5 inline-block size-1.5 animate-pulse rounded-full bg-stop align-middle motion-reduce:animate-none" aria-label="streaming now" />
}

/** The stream's state in words, for the Live page. */
export function OnAirStatus() {
  const { data, now } = useLive()
  const s = data?.stream
  if (!s) return <span className="text-ash">checking the stream…</span>
  if (!s.live) return <span className="text-ash">off air</span>
  return (
    <span className="text-stop">
      on air{s.title ? `: ${s.title}` : ''}
      {s.viewers > 0 && `, ${s.viewers} watching`}
      {s.startedAt && now ? `, started ${ago(s.startedAt, now)}` : ''}
    </span>
  )
}
