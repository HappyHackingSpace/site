'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { useLive } from '@/components/live/live'
import { useTheme } from '@/components/snow'
import { useI18n } from '@/i18n/client'
import { intlOf } from '@/i18n/locales'
import { fmt } from '@/i18n/rich'
import { moonLit, moonName, moonPhase } from '@/lib/moon'
import { drawLive, drawStatic, layout, type Layout } from './night-canvas'
import { SpaceSky } from './space-sky'
import { AutumnGrove } from './autumn-scene'
import { SpringBank } from './spring-scene'
import { SummerSea } from './summer-scene'
import { WinterLake } from './winter-scene'

const HEIGHT = 260
const AWAKE_MS = 9000
const SAY_MS = 7000

const when = (lang: string, t: number) =>
  new Intl.DateTimeFormat(intlOf(lang), { timeZone: 'Europe/Istanbul', weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(t)
const clip = (s: string, n = 96) => (s.length > n ? `${s.slice(0, n - 1)}…` : s)
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Anything on the page can call the fox: the terminal's `fox` command does. */
export const FOX_EVENT = 'hhs:fox'

type Say = { text: string; key: number }

/**
 * Amed at night: the sky with the fox floating in it, over the walls, the gate
 * and the Ten-Eyed Bridge. The fox sleeps while the door of the space is
 * locked, wakes when someone is in, and talks when someone ships. In winter the
 * whole scene gives way to a frozen lake the fox skates on, in spring to the
 * river bank in blossom, and in summer to the sea floor, where it dives.
 */
export function NightScene() {
  const { data, now } = useLive()
  const { t: { fox: t, live }, lang, city } = useI18n()
  const wrap = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [say, setSay] = useState<Say | null>(null)
  const [awakeUntil, setAwakeUntil] = useState(0)
  const [line, setLine] = useState(0)
  const seen = useRef<Set<string> | null>(null)
  const theme = useTheme()
  const Season = theme === 'winter' ? WinterLake : theme === 'spring' ? SpringBank : theme === 'summer' ? SummerSea : theme === 'autumn' ? AutumnGrove : null

  const door = data?.door
  const known = !!door && door.state !== 'unknown' && !door.stale
  const open = known && door.state === 'open'
  const asleep = known && !open && now > awakeUntil
  const phase = moonPhase(now || Date.parse('2026-01-01'))
  // moonName gives "waxing crescent"; the dictionary keys it as waxingCrescent.
  const moon = t.moon[moonName(phase).replace(/ (\w)/g, (_, c: string) => c.toUpperCase()) as keyof typeof t.moon]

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
      // Hidden or not laid out yet: a zero-size canvas cannot be drawn from.
      if (!w) return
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
        drawStatic(sctx, lay, moonPhase(Date.now()), false)
      }
      paint(performance.now())
    }
    const ro = new ResizeObserver(resize)
    ro.observe(el)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reducedMotion()) raf = requestAnimationFrame(loop)
    })
    // The canvas, not its wrapper: hidden under a seasonal scene it stops intersecting, and the loop rests.
    io.observe(cv)
    return () => {
      ro.disconnect()
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [])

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
      speak(clip(fmt(a.detail ? t.says.activityDetail : t.says.activity, { who: a.who, what: live.activity[a.what], repo: a.repo, detail: a.detail ?? '' })))
    }, 0)
    return () => clearTimeout(timer)
  }, [data, t])

  const poke = () => {
    setAwakeUntil(Date.now() + AWAKE_MS)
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

  const label = asleep ? t.scene.wake : t.scene.ask
  // Whichever fox is out, its speech bubble and sleep marks ride along with it.
  const bubble = (
    <>
      {say && (
        <p
          key={say.key}
          className="fox-say absolute bottom-3 left-[var(--edge,0px)] w-max max-w-[min(20rem,80vw)] -translate-x-1/2 border border-flag/50 bg-basalt px-3 py-2 font-pixel text-[12px] leading-snug text-mortar"
        >
          {say.text}
        </p>
      )}
      {asleep && (
        <span aria-hidden className="absolute bottom-0 left-5">
          {[0, 1, 2].map(i => (
            <svg key={i} viewBox="0 0 4 4" width={8 + i * 2} height={8 + i * 2} className="fox-z absolute" style={{ animationDelay: `${i * 1.1}s` }} shapeRendering="crispEdges">
              <path d="M0 0h4v1h-4zM2 1h1v1h-1zM1 2h1v1h-1zM0 3h4v1h-4z" fill="#efe9dc" />
            </svg>
          ))}
        </span>
      )}
    </>
  )

  return (
    <div ref={wrap} className="relative mt-10 select-none" data-snow-floor data-open={open ? '1' : '0'}>
      {Season ? (
        <Season asleep={asleep} onPoke={poke} label={label} caption={fmt(t.scene.caption, { city, moon })}>
          {bubble}
        </Season>
      ) : (
        <SpaceSky asleep={asleep} onPoke={poke} label={label}>
          {bubble}
        </SpaceSky>
      )}
      {/* The city stays mounted under a seasonal scene, hidden, so switching the theme never rebuilds it. */}
      <div className={`relative overflow-hidden ${Season ? 'hidden' : ''}`} style={{ height: HEIGHT }}>
        <canvas
          ref={canvas}
          data-open={open ? '1' : '0'}
          className="absolute inset-0"
          role="img"
          aria-label={fmt(open ? t.scene.ariaOpen : t.scene.aria, { city, moon })}
        />
        <p className="absolute bottom-2 right-4 font-pixel text-[10px] text-shade">{fmt(t.scene.caption, { city, moon })}</p>
      </div>
      <div aria-live="polite" className="sr-only">
        {say?.text}
      </div>
    </div>
  )
}
