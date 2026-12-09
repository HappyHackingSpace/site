'use client'

import Image from 'next/image'
import Link from 'next/link'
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
  open: { label: 'door open', dot: 'bg-[#46e08a] shadow-[0_0_12px_#46e08a]', text: 'Someone is in the space right now.' },
  closed: { label: 'door closed', dot: 'bg-[#ff6b5b]', text: 'Nobody is in the space right now.' },
  unknown: { label: 'door unknown', dot: 'border border-[#7d7a74]', text: 'The door sensor is not reporting.' }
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
    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-pixel text-[12px] text-[#a9a59d]">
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
      <p className="flex items-center gap-2 font-pixel text-[11px] text-[#7d7a74]">
        <span className="size-1.5 animate-pulse rounded-full bg-flag motion-reduce:animate-none" />
        live from github, refreshes every 30s
      </p>
      <ul className="mt-3 border-t border-white/[0.08]" aria-live="polite">
        {items.map(a => (
          <li key={a.id} className={`grid grid-cols-[28px_1fr_auto] items-center gap-3 border-b border-white/[0.08] py-2.5 ${fresh.has(a.id) ? 'animate-[flash_2s_ease-out]' : ''}`}>
            <Image src={a.avatar} alt="" width={28} height={28} className="rounded-full" unoptimized />
            <p className="min-w-0 truncate text-[15px]">
              <span className="font-medium">{a.who}</span> <span className="text-[#a9a59d]">{a.what}</span>{' '}
              <Link href={`/projects/${a.repo}`} className="hover:text-flag">{a.repo}</Link>
              {a.detail && <span className="text-[#7d7a74]">: {a.detail}</span>}
            </p>
            <span className="font-pixel text-[11px] tabular-nums text-[#7d7a74]">{now ? ago(a.at, now) : ''}</span>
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
    <p className={`font-dot text-[clamp(1.8rem,4vw,2.6rem)] font-black leading-none ${on ? 'text-flag' : 'text-[#efe9dc]'}`}>
      {on ? 'happening now' : `T-${span(start - now)}`}
    </p>
  )
}
