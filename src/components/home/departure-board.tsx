'use client'

import Link from '@/i18n/link'
import { useEffect, useRef, useState } from 'react'
import { useI18n } from '@/i18n/client'

export type Departure = { day: string; time: string; title: string; place: string; status: string; soon: boolean; href: string }

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:./'

/** Text that flips through characters like a split-flap board before settling. */
function Flap({ text, delay, run }: { text: string; delay: number; run: boolean }) {
  const [shown, setShown] = useState(text)
  useEffect(() => {
    if (!run) return
    let frame = 0
    // Each character settles a little after the one before it, like a real board.
    const settle = (i: number) => 6 + i * 0.5 + delay / 45
    const id = setInterval(() => {
      frame++
      setShown([...text].map((c, i) => (c === ' ' || frame >= settle(i) ? c : GLYPHS[Math.floor(Math.random() * GLYPHS.length)])).join(''))
      if (frame >= settle(text.length)) clearInterval(id)
    }, 45)
    return () => clearInterval(id)
  }, [text, delay, run])
  return (
    // Screen readers get the settled text; the scramble is for eyes only.
    <span className="tabular-nums">
      <span aria-hidden="true">{shown}</span>
      <span className="sr-only">{text}</span>
    </span>
  )
}

export function DepartureBoard({ rows }: { rows: Departure[] }) {
  const t = useI18n().t.home.board
  const ref = useRef<HTMLDivElement>(null)
  const [run, setRun] = useState(false)
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setRun(true), { threshold: 0.4 })
    if (ref.current) io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className="overflow-hidden rounded-xl border border-white/10 bg-void">
      <div className="grid grid-cols-[4.5rem_4rem_1fr] gap-4 border-b border-white/10 px-5 py-3 font-pixel text-[11px] text-ash md:grid-cols-[5rem_4.5rem_1fr_16rem_8rem]">
        <span>{t.day}</span>
        <span>{t.time}</span>
        <span>{t.event}</span>
        <span className="hidden md:block">{t.where}</span>
        <span className="hidden md:block">{t.status}</span>
      </div>
      <ul>
        {rows.map((r, i) => (
          <li key={r.href + i}>
            <Link
              href={r.href}
              className="group grid grid-cols-[4.5rem_4rem_1fr] items-baseline gap-4 border-b border-white/[0.06] px-5 py-3.5 font-pixel text-[14px] text-mortar last:border-0 hover:bg-white/[0.03] md:grid-cols-[5rem_4.5rem_1fr_16rem_8rem]"
            >
              {/* Only the board's own words are capitalised. Titles and places are names in
                  several languages, and no one casing rule gets all of them right (FRİDAYS). */}
              <span className="uppercase text-dust"><Flap text={r.day} delay={i * 120} run={run} /></span>
              <span className="text-flag"><Flap text={r.time} delay={i * 120 + 60} run={run} /></span>
              <span className="truncate group-hover:text-flag"><Flap text={r.title} delay={i * 120 + 120} run={run} /></span>
              <span className="hidden truncate text-dust md:block"><Flap text={r.place} delay={i * 120 + 180} run={run} /></span>
              <span className={`hidden uppercase md:block ${r.soon ? 'text-flag' : 'text-ash'}`}>
                <Flap text={r.status} delay={i * 120 + 240} run={run} />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
