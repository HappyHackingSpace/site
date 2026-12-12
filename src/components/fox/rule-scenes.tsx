'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useI18n } from '@/i18n/client'
import { Fox } from './fox'

const LOOP_MS = 7000
// Reduced motion gets the moment the story lands, held still.
const STILL_T = 0.9

/** 0..1, looping, ticking only while the scene is on screen. */
function useLoop(ref: React.RefObject<HTMLElement | null>) {
  const [t, setT] = useState(0)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      const id = setTimeout(() => setT(STILL_T), 0)
      return () => clearTimeout(id)
    }
    let raf = 0
    let last = 0
    let origin = 0
    const tick = (now: number) => {
      raf = requestAnimationFrame(tick)
      if (now - last < 50) return
      last = now
      if (!origin) origin = now
      setT(((now - origin) % LOOP_MS) / LOOP_MS)
    }
    const io = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(raf)
      if (e.isIntersecting) {
        origin = 0
        raf = requestAnimationFrame(tick)
      }
    })
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [ref])
  return t
}

const seg = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)))
const stride = (t: number) => (Math.floor(t * 40) % 2 ? 'walkB' : 'walkA')
const hopY = (t: number, at: number) => {
  const p = seg(t, at, at + 0.06)
  return p > 0 && p < 1 ? -Math.sin(p * Math.PI) * 14 : 0
}

function Stage({ label, children }: { label: string; children: (t: number) => ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const t = useLoop(ref)
  return (
    <div ref={ref} role="img" aria-label={label} className="relative h-28 overflow-hidden border-b border-white/[0.08]">
      {children(t)}
    </div>
  )
}

function At({ x, y = 0, children }: { x: number; y?: number; children: ReactNode }) {
  return (
    <div className="absolute bottom-0" style={{ left: `${x}%`, transform: `translateY(${y}px)` }}>
      {children}
    </div>
  )
}

const HEART = 'M1 0h2v1h-2zM4 0h2v1h-2zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z'

function Excellent() {
  const label = useI18n().t.fox.rules.excellent
  return (
    <Stage label={label}>
      {t => {
        const walk = seg(t, 0, 0.4)
        const arrived = t >= 0.4
        const heart = seg(t, 0.45, 0.8)
        return (
          <>
            <At x={-14 + walk * 56}>
              <Fox alive seed={1} pose={arrived ? 'sit' : stride(t)} size={64} look={arrived ? 1 : 0} blink={t > 0.62 && t < 0.64} />
            </At>
            <At x={62} y={hopY(t, 0.44)}>
              <Fox alive seed={2} pose="sit" size={44} look={-1} blink={t > 0.2 && t < 0.22} />
            </At>
            {heart > 0 && heart < 1 && (
              <svg viewBox="0 0 7 6" width={21} height={18} className="absolute" style={{ left: '55%', bottom: 58 + heart * 26, opacity: 1 - heart }} shapeRendering="crispEdges" aria-hidden>
                <path d={HEART} fill="#ffd82b" />
              </svg>
            )}
          </>
        )
      }}
    </Stage>
  )
}

const BRICKS = 9
const GAP = 3

function DoOcracy() {
  const label = useI18n().t.fox.rules.doOcracy
  return (
    <Stage label={label}>
      {t => {
        const walk = seg(t, 0, 0.42)
        const fixed = t >= 0.52
        const flash = fixed && t < 0.6
        return (
          <>
            <div className="absolute bottom-0 right-0 flex gap-[3px]" style={{ width: '46%' }} aria-hidden>
              {Array.from({ length: BRICKS }, (_, i) => (
                <div key={i} className="flex flex-1 flex-col gap-[3px]">
                  {[0, 1, 2].map(r => {
                    const hole = i === GAP && r === 0
                    const cls = hole ? (fixed ? (flash ? 'bg-white' : 'bg-flag') : t % 0.1 < 0.05 ? 'border border-dashed border-flag/60' : 'border border-dashed border-flag/20') : 'bg-white/15'
                    return <span key={r} className={`block h-3 ${cls}`} />
                  })}
                </div>
              ))}
            </div>
            <At x={-14 + walk * 46} y={hopY(t, 0.46)}>
              <Fox alive seed={3} pose={t < 0.42 ? stride(t) : 'sit'} size={64} look={t >= 0.42 ? 1 : 0} swish={fixed && Math.floor(t * 12) % 2 === 0} />
            </At>
          </>
        )
      }}
    </Stage>
  )
}

// A lightweight spaceship from the Game of Life: it carries something across
// the board without falling apart.
const W = 30
const H = 6
const SHIP = [[1, 1], [4, 1], [5, 2], [1, 3], [5, 3], [2, 4], [3, 4], [4, 4], [5, 4]]
const FRAMES = (() => {
  let cells = new Set(SHIP.map(([x, y]) => `${x},${y}`))
  const out: string[][] = []
  // Stop on a generation divisible by four so the ship rests in its clean phase.
  for (let g = 0; g <= 40; g++) {
    out.push([...cells])
    const next = new Set<string>()
    const count = new Map<string, number>()
    for (const k of cells) {
      const [x, y] = k.split(',').map(Number)
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue
          const nx = x + dx
          const ny = y + dy
          if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue
          count.set(`${nx},${ny}`, (count.get(`${nx},${ny}`) ?? 0) + 1)
        }
    }
    for (const [k, n] of count) if (n === 3 || (n === 2 && cells.has(k))) next.add(k)
    cells = next
  }
  return out
})()

function Owing() {
  const label = useI18n().t.fox.rules.owing
  return (
    <Stage label={label}>
      {t => {
        const g = Math.min(FRAMES.length - 1, Math.floor(seg(t, 0.05, 0.75) * FRAMES.length))
        const arrived = t > 0.76
        return (
          <>
            <At x={0}>
              <Fox alive seed={4} pose="sit" size={56} look={1} blink={t > 0.4 && t < 0.42} />
            </At>
            <svg viewBox={`0 0 ${W} ${H}`} className="absolute bottom-3" style={{ left: '22%', width: '56%' }} shapeRendering="crispEdges" aria-hidden>
              <rect width={W} height={H} fill="rgba(255,255,255,0.03)" />
              {FRAMES[g].map(k => {
                const [x, y] = k.split(',').map(Number)
                return <rect key={k} x={x + 0.1} y={y + 0.1} width={0.8} height={0.8} fill={arrived ? '#efe9dc' : '#ffd82b'} />
              })}
            </svg>
            <At x={82} y={hopY(t, 0.76)}>
              <Fox alive seed={5} pose="sit" size={40} look={-1} ear={arrived && t < 0.8} swish={arrived && Math.floor(t * 12) % 2 === 0} />
            </At>
          </>
        )
      }}
    </Stage>
  )
}

const STALKS = 28

// Rule 0: a field of stubble after the harvest. The fox clears a patch, and once
// the ground is bare a yellow sprout comes up in it.
function Zero() {
  const label = useI18n().t.fox.rules.zero
  return (
    <Stage label={label}>
      {t => {
        const walk = seg(t, 0, 0.45)
        const fox = -14 + walk * 50
        const sprout = seg(t, 0.55, 0.8)
        return (
          <>
            <div className="absolute inset-x-0 bottom-0 flex items-end justify-between px-1" aria-hidden>
              {Array.from({ length: STALKS }, (_, i) => {
                const x = (i / (STALKS - 1)) * 100
                // Stalks in the patch fall as the fox reaches them.
                const cleared = x > 34 && x < 62 && fox + 10 > x - 34
                return <div key={i} className="w-[3px] bg-white/20" style={{ height: cleared ? 0 : 8 + ((i * 7) % 3) * 4 }} />
              })}
            </div>
            {sprout > 0 && (
              <svg viewBox="0 0 5 6" width={20} height={24} className="absolute bottom-0" style={{ left: '50%', clipPath: `inset(${(1 - sprout) * 100}% 0 0 0)` }} shapeRendering="crispEdges" aria-hidden>
                <path d="M2 2h1v4h-1zM0 1h2v1h-2zM3 0h2v1h-2zM3 1h1v1h-1z" fill="#ffd82b" />
              </svg>
            )}
            <At x={fox}>
              <Fox alive seed={7} pose={t >= 0.45 ? 'sit' : stride(t)} size={56} look={t >= 0.5 ? 1 : 0} blink={t > 0.7 && t < 0.72} />
            </At>
          </>
        )
      }}
    </Stage>
  )
}

export function RuleScene({ n }: { n: 0 | 1 | 2 | 3 }) {
  return n === 0 ? <Zero /> : n === 1 ? <Excellent /> : n === 2 ? <DoOcracy /> : <Owing />
}
