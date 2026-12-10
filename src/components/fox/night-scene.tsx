'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useLive } from '@/components/live/live'
import { useI18n } from '@/i18n/client'
import { intlOf } from '@/i18n/locales'
import { fmt } from '@/i18n/rich'
import { moonLit, moonName, moonPhase } from '@/lib/moon'
import { Fox } from './fox'
import { drawLive, drawStatic, GROUND_FROM_BOTTOM, layout, type Layout } from './night-canvas'
import { PALETTE, SPACE_FOX, SPACE_FOX_KICK, type Face } from './sprites'

const SIZE = 72
const PX_PER_S = 70
const STRIDE_MS = 150
const AWAKE_MS = 9000
const SAY_MS = 7000

const when = (lang: string, t: number) =>
  new Intl.DateTimeFormat(intlOf(lang), { timeZone: 'Europe/Istanbul', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(t)
const rand = (a: number, b: number) => a + Math.random() * (b - a)
const clip = (s: string, n = 96) => (s.length > n ? `${s.slice(0, n - 1)}…` : s)
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Anything on the page can call the fox: the terminal's `fox` command does. */
export const FOX_EVENT = 'hhs:fox'

type Walk = { from: number; to: number; start: number }

/**
 * The fox lives at the gate of the old city. It sleeps while the door of the
 * space is locked, sits up when someone is in, and jumps when someone ships.
 */
// Point at it and it paddles, wags and blinks; click it and it somersaults.
function SpaceFox() {
  const [hover, setHover] = useState(false)
  const [tick, setTick] = useState(0)
  const [flips, setFlips] = useState(0)
  useEffect(() => {
    if (!hover) return
    const id = setInterval(() => setTick(n => n + 1), 170)
    return () => clearInterval(id)
  }, [hover])
  const rows = hover && tick % 2 ? SPACE_FOX_KICK : SPACE_FOX
  const blink = hover && tick % 9 === 4
  return (
    <div
      className="pointer-events-auto relative cursor-pointer"
      onPointerEnter={() => setHover(true)}
      onPointerLeave={() => setHover(false)}
      onClick={() => setFlips(f => f + 1)}
    >
      <svg key={flips} viewBox={`0 0 ${rows[0].length} ${rows.length}`} width={68} height={64} shapeRendering="crispEdges" className={flips ? 'space-fox-flip' : ''}>
        <circle cx="8.5" cy="6" r="5.6" fill="rgba(239,233,220,0.07)" />
        {rows.flatMap((row, y) =>
          [...row].map((ch, x) =>
            ch === '.' ? null : (
              <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill={ch === 'H' ? 'rgba(239,233,220,0.75)' : ch === 'E' && blink ? PALETTE.Y : PALETTE[ch]} />
            )
          )
        )}
      </svg>
      {flips > 0 && (
        <span key={`b${flips}`} aria-hidden className="pointer-events-none absolute left-1/2 top-1/2">
          {Array.from({ length: 8 }, (_, i) => (
            <svg
              key={i}
              viewBox="0 0 3 3"
              width="8"
              height="8"
              className="space-burst absolute"
              style={{ '--dx': `${Math.cos((i / 8) * Math.PI * 2) * 56}px`, '--dy': `${Math.sin((i / 8) * Math.PI * 2) * 56}px` } as React.CSSProperties}
              shapeRendering="crispEdges"
            >
              <path d="M1 0h1v3h-1zM0 1h3v1h-3z" fill={i % 2 ? '#efe9dc' : '#ffd82b'} />
            </svg>
          ))}
        </span>
      )}
    </div>
  )
}

export function NightScene() {
  const { data, now } = useLive()
  const { t: { fox: t, live }, lang, city } = useI18n()
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [L, setL] = useState<Layout | null>(null)
  const [x, setX] = useState<number | null>(null)
  const [walk, setWalk] = useState<Walk | null>(null)
  const [stride, setStride] = useState(0)
  const [face, setFace] = useState<Face>({})
  const [say, setSay] = useState<{ text: string; key: number } | null>(null)
  const [hop, setHop] = useState(0)
  const [hopping, setHopping] = useState(false)
  const [awakeUntil, setAwakeUntil] = useState(0)
  const [line, setLine] = useState(0)
  const [lean, setLean] = useState<[number, number]>([0, 0])
  const seen = useRef<Set<string> | null>(null)
  const entered = useRef(false)

  const door = data?.door
  const known = !!door && door.state !== 'unknown' && !door.stale
  const open = known && door.state === 'open'
  const asleep = known && !open && now > awakeUntil && !walk
  const phase = moonPhase(now || Date.parse('2026-01-01'))
  // moonName gives "waxing crescent"; the dictionary keys it as waxingCrescent.
  const moon = t.moon[moonName(phase).replace(/ (\w)/g, (_, c: string) => c.toUpperCase()) as keyof typeof t.moon]
  const home = L ? L.gateX - 30 - SIZE - 6 : 0
  const fx = x ?? home

  const lines = useMemo(() => {
    const out: string[] = []
    if (open) out.push(t.says.open)
    else if (known) out.push(t.says.locked)
    else out.push(t.says.unknown)
    const next = data?.events[0]
    if (next) out.push(fmt(t.says.next, { title: next.title, when: when(lang, next.start) }))
    const merge = data?.activity.find(a => a.what === 'mergedPr')
    if (merge) out.push(clip(fmt(merge.detail ? t.says.mergedDetail : t.says.merged, { who: merge.who, repo: merge.repo, detail: merge.detail ?? '' })))
    out.push(fmt(t.says.moon, { moon, lit: Math.round(moonLit(phase) * 100) }))
    return out
  }, [data, open, known, phase, t, lang, moon])

  const speak = (text: string) => setSay({ text, key: Date.now() })

  // Legs tuck in for as long as the jump animation runs.
  useEffect(() => {
    if (!hop) return
    const on = setTimeout(() => setHopping(true), 0)
    const off = setTimeout(() => setHopping(false), 600)
    return () => {
      clearTimeout(on)
      clearTimeout(off)
    }
  }, [hop])

  useEffect(() => {
    if (!say) return
    const t = setTimeout(() => setSay(null), SAY_MS)
    return () => clearTimeout(t)
  }, [say])

  // Size the canvas and redraw the still city whenever the width changes.
  useEffect(() => {
    const el = wrap.current
    const cv = canvas.current
    if (!el || !cv) return
    const still = document.createElement('canvas')
    let lay: Layout | null = null
    let raf = 0
    let last = 0
    let visible = false
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    const paint = (t: number) => {
      const ctx = cv.getContext('2d')
      if (!ctx || !lay) return
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, lay.w, lay.h)
      ctx.drawImage(still, 0, 0, lay.w, lay.h)
      drawLive(ctx, lay, t / 1000, cv.dataset.open === '1')
    }
    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      // Fifteen frames a second is plenty for twinkling and a slow river.
      if (t - last < 66) return
      last = t
      paint(t)
    }
    const resize = () => {
      const w = el.clientWidth
      const HEIGHT = el.clientHeight
      lay = layout(w, HEIGHT)
      for (const c of [cv, still]) {
        c.width = Math.round(w * dpr)
        c.height = Math.round(HEIGHT * dpr)
      }
      cv.style.width = `${w}px`
      cv.style.height = `${HEIGHT}px`
      const sctx = still.getContext('2d')
      if (sctx) {
        sctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        drawStatic(sctx, lay, moonPhase(Date.now()))
      }
      setL(lay)
      paint(performance.now())
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reducedMotion()) raf = requestAnimationFrame(loop)
    })
    io.observe(el)
    return () => {
      ro.disconnect()
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

  // The fox trots in the first time someone scrolls down to it, if anyone is home.
  useEffect(() => {
    const el = wrap.current
    if (!el || !L || !data || entered.current) return
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || entered.current) return
      entered.current = true
      if (!asleep && !reducedMotion()) setWalk({ from: -SIZE, to: home, start: performance.now() })
    }, { threshold: 0.5 })
    io.observe(el)
    return () => io.disconnect()
  }, [L, data, asleep, home])

  useEffect(() => {
    if (!walk) return
    let raf = 0
    const ms = (Math.abs(walk.to - walk.from) / PX_PER_S) * 1000
    const tick = (t: number) => {
      const p = Math.min(1, (t - walk.start) / ms)
      setX(walk.from + (walk.to - walk.from) * p)
      setStride(Math.floor((t - walk.start) / STRIDE_MS) % 2)
      if (p < 1) raf = requestAnimationFrame(tick)
      else setWalk(null)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [walk])

  // Awake, it fidgets and now and then wanders along the wall.
  useEffect(() => {
    if (asleep || walk || !L) return
    const timers = [
      setInterval(() => {
        setFace(f => ({ ...f, blink: true }))
        setTimeout(() => setFace(f => ({ ...f, blink: false })), 140)
      }, rand(2600, 5200)),
      setInterval(() => {
        setFace(f => ({ ...f, ear: true }))
        setTimeout(() => setFace(f => ({ ...f, ear: false })), 220)
      }, rand(6000, 11000)),
      setInterval(() => setFace(f => ({ ...f, swish: !f.swish })), rand(900, 1400))
    ]
    const wander = setTimeout(() => {
      if (reducedMotion()) return
      const to = Math.round(rand(24, Math.max(40, L.wallEnd - SIZE - 24)))
      setWalk({ from: fx, to: Math.abs(to - fx) < 60 ? home : to, start: performance.now() })
    }, rand(14000, 26000))
    return () => {
      timers.forEach(clearInterval)
      clearTimeout(wander)
    }
  }, [asleep, walk, L, fx, home])

  // Its eyes follow the pointer.
  useEffect(() => {
    if (asleep) return
    const move = (e: PointerEvent) => {
      const r = wrap.current?.getBoundingClientRect()
      if (!r) return
      const dx = e.clientX - (r.left + fx + SIZE / 2)
      const look = dx > 60 ? 1 : dx < -60 ? -1 : 0
      setFace(f => (f.look === look ? f : { ...f, look }))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => window.removeEventListener('pointermove', move)
  }, [asleep, fx])

  // Something new on GitHub: the fox wakes up, jumps and tells you who.
  useEffect(() => {
    const list = data?.activity
    if (!list) return
    if (!seen.current) {
      seen.current = new Set(list.map(a => a.id))
      return
    }
    const fresh = list.filter(a => !seen.current!.has(a.id))
    if (!fresh.length) return
    fresh.forEach(a => seen.current!.add(a.id))
    const a = fresh[0]
    const timer = setTimeout(() => {
      setAwakeUntil(Date.now() + AWAKE_MS)
      setHop(h => h + 1)
      speak(clip(fmt(a.detail ? t.says.activityDetail : t.says.activity, { who: a.who, what: live.activity[a.what], repo: a.repo, detail: a.detail ?? '' })))
    }, 0)
    return () => clearTimeout(timer)
  }, [data, t])

  const poke = () => {
    setAwakeUntil(Date.now() + AWAKE_MS)
    setHop(h => h + 1)
    speak(lines[line % lines.length])
    setLine(i => i + 1)
  }

  const pokeRef = useRef(poke)
  useEffect(() => {
    pokeRef.current = poke
  })
  useEffect(() => {
    const call = () => {
      wrap.current?.scrollIntoView({ behavior: reducedMotion() ? 'auto' : 'smooth', block: 'end' })
      setTimeout(() => pokeRef.current(), 600)
    }
    window.addEventListener(FOX_EVENT, call)
    return () => window.removeEventListener(FOX_EVENT, call)
  }, [])

  const pose = walk ? (stride ? 'walkB' : 'walkA') : asleep ? 'sleep' : hopping ? 'jump' : 'sit'
  const flip = !!walk && walk.to < walk.from

  return (
    <div ref={wrap} className="relative mt-10 h-[440px] overflow-hidden select-none md:h-[640px]" data-open={open ? '1' : '0'} onPointerMove={e => {
      const r = e.currentTarget.getBoundingClientRect()
      setLean([((e.clientX - r.left) / r.width - 0.5) * 60, ((e.clientY - r.top) / r.height - 0.4) * 40])
    }} onPointerLeave={() => setLean([0, 0])}>
      <canvas
        ref={canvas}
        data-open={open ? '1' : '0'}
        className="absolute inset-0"
        role="img"
        aria-label={fmt(open ? t.scene.ariaOpen : t.scene.aria, { city, moon })}
      />
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2">
        <div className="space-fox-lean" style={{ transform: `translate(${lean[0]}px, ${lean[1]}px)` }}>
          <div className="space-fox-drift">
            <div className="space-fox-bob relative">
              <SpaceFox />
              {[[-18, 30, 0], [62, 6, 1.3], [48, 52, 2.4]].map(([x, y, d]) => (
                <svg key={d} viewBox="0 0 3 3" width="9" height="9" className="space-spark absolute" style={{ left: x, top: y, animationDelay: `${d}s` }} shapeRendering="crispEdges">
                  <path d="M1 0h1v3h-1zM0 1h3v1h-3z" fill="#ffd82b" />
                </svg>
              ))}
            </div>
          </div>
        </div>
      </div>
      {L && (
        <div className="absolute" style={{ left: 0, bottom: GROUND_FROM_BOTTOM - 1, transform: `translateX(${fx}px)` }}>
          {say && (
            <p
              key={say.key}
              className="fox-say absolute bottom-full left-0 mb-3 w-max max-w-[min(20rem,80vw)] border border-flag/50 bg-basalt px-3 py-2 font-pixel text-[12px] leading-snug text-mortar"
            >
              {say.text}
            </p>
          )}
          {asleep && (
            <span aria-hidden className="absolute left-[18px] top-0">
              {[0, 1, 2].map(i => (
                <svg key={i} viewBox="0 0 4 4" width={8 + i * 2} height={8 + i * 2} className="fox-z absolute" style={{ animationDelay: `${i * 1.1}s` }} shapeRendering="crispEdges">
                  <path d="M0 0h4v1h-4zM2 1h1v1h-1zM1 2h1v1h-1zM0 3h4v1h-4z" fill="#efe9dc" />
                </svg>
              ))}
            </span>
          )}
          <button
            type="button"
            onClick={poke}
            className="block cursor-pointer outline-offset-4"
            aria-label={asleep ? t.scene.wake : t.scene.ask}
          >
            <span key={hop} className={`block origin-bottom ${hop ? 'fox-hop' : ''} ${asleep ? 'fox-breathe' : ''}`}>
              <Fox pose={pose} flip={flip} size={SIZE} {...face} />
            </span>
          </button>
        </div>
      )}
      <p className="absolute bottom-2 right-4 font-pixel text-[10px] text-shade">
        {fmt(t.scene.caption, { city, moon })}
      </p>
      <div aria-live="polite" className="sr-only">
        {say?.text}
      </div>
    </div>
  )
}
