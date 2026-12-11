'use client'

import { useEffect, useRef } from 'react'
import { createSky, type Rect } from './space-canvas'
import { HELMET, idleFace, PALETTE, SPACE_FOX, SPACE_FOX_KICK, TWINKLE_FPS, twinkles } from './sprites'

const PX = 4.5
const FPS = 7
const HOME = { x: 0.5, y: 0.58 }
const LAUNCH = 2.2
const SPIN = 0.8
const ease = (k: number) => 1 - (1 - k) ** 3
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// One canvas per frame of the fox, drawn once: paddling legs, a flickering jet and blinking eyes.
function foxFrames() {
  const make = (rows: string[], jet: boolean, closed: boolean, look = 0) => {
    const c = document.createElement('canvas')
    c.width = rows[0].length + 3
    c.height = rows.length
    const ctx = c.getContext('2d')!
    rows.forEach((row, y) =>
      [...row].forEach((ch, x) => {
        if (ch === '.') return
        if (ch === 'E') {
          ctx.fillStyle = PALETTE.Y
          ctx.fillRect(x + 3, y, 1, 1)
          if (closed) return
          ctx.fillStyle = PALETTE.E
          ctx.fillRect(x + 3 + look, y, 1, 1)
          return
        }
        ctx.fillStyle = PALETTE[ch]
        ctx.fillRect(x + 3, y, 1, 1)
      })
    )
    ctx.fillStyle = 'rgba(239,233,220,0.07)'
    ctx.beginPath()
    ctx.arc(3 + HELMET.cx + 0.5, HELMET.cy + 0.5, HELMET.r - 0.5, Math.PI, 0)
    ctx.rect(3 + HELMET.cx + 1.5 - HELMET.r, HELMET.cy + 0.5, HELMET.r * 2 - 2, HELMET.collar - HELMET.cy - 0.5)
    ctx.fill()
    if (jet) {
      ctx.fillStyle = PALETTE.Y
      ctx.fillRect(7, 14, 1, 1)
      ctx.fillRect(6, 15, 1, 1)
    }
    return c
  }
  // The paddle loop, once for each way it can be looking.
  const loop = (look: number) => [make(SPACE_FOX, true, false, look), make(SPACE_FOX_KICK, false, false, look), make(SPACE_FOX, false, false, look), make(SPACE_FOX_KICK, true, false, look)]
  return {
    loop: { '-1': loop(-1), '0': loop(0), '1': loop(1) } as Record<string, HTMLCanvasElement[]>,
    blink: make(SPACE_FOX, false, true),
    sleep: make(SPACE_FOX, false, true)
  }
}

/**
 * The sky and the fox floating in it. Like the character on claude.dev, the fox
 * drifts after your pointer on a slow spring, tilts with its speed and bobs;
 * clicking empty sky sends a shooting star. It lifts off from the city the
 * first time the sky shows; pointing at it speeds its paddling, and clicking
 * it makes it somersault and talk.
 */
export function SpaceSky({ asleep, onPoke, label, children }: { asleep: boolean; onPoke: () => void; label: string; children?: React.ReactNode }) {
  const stage = useRef<HTMLDivElement>(null)
  const skyCanvas = useRef<HTMLCanvasElement>(null)
  const foxCanvas = useRef<HTMLCanvasElement>(null)
  const hit = useRef<HTMLButtonElement>(null)
  const follow = useRef<HTMLDivElement>(null)
  const sleeping = useRef(asleep)
  const poke = useRef(onPoke)
  const sky = useRef(createSky())

  useEffect(() => {
    sleeping.current = asleep
    poke.current = onPoke
  })

  useEffect(() => {
    const el = stage.current
    const sc = skyCanvas.current
    const fc = foxCanvas.current
    if (!el || !sc || !fc) return
    const sctx = sc.getContext('2d')!
    const fctx = fc.getContext('2d')!
    const frames = foxFrames()
    const still = reducedMotion()
    const css = getComputedStyle(document.documentElement)
    const dot = css.getPropertyValue('--color-ash').trim() || '#7d786f'
    const shot = css.getPropertyValue('--color-flag').trim() || '#ffd82b'
    let w = 0
    let h = 0
    let dpr = 1
    const fit = () => {
      dpr = Math.min(2, devicePixelRatio || 1)
      w = el.clientWidth
      h = el.clientHeight
      for (const [c, ctx] of [
        [sc, sctx],
        [fc, fctx]
      ] as const) {
        c.width = Math.max(1, w * dpr)
        c.height = Math.max(1, h * dpr)
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
        ctx.imageSmoothingEnabled = false
      }
    }
    fit()
    const ro = new ResizeObserver(fit)
    ro.observe(el)

    // Where the pointer is, as a share of the sky; null when it is elsewhere.
    let pointer: { x: number; y: number } | null = null
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      pointer = { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
    }
    const leave = () => (pointer = null)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerleave', leave)

    // Pointing at the fox makes it paddle faster; clicking it makes it somersault.
    let hovered = false
    let spunAt = -1
    const enter = () => (hovered = true)
    const out = () => (hovered = false)
    const spin = () => (spunAt = performance.now())
    const button = hit.current
    button?.addEventListener('pointerenter', enter)
    button?.addEventListener('pointerleave', out)
    button?.addEventListener('click', spin)

    let x = HOME.x
    let y = HOME.y
    let vx = 0
    let vy = 0
    let tilt = 0
    let shown = 0
    // It lifts off from the city below the first time the sky comes into view.
    let launchedAt = -1
    // Left alone, every few seconds it does something: a slow roll, or a long look at the moon.
    let beat: { kind: 'roll' | 'moon'; at: number } | null = null
    let nextBeat = performance.now() + 9000
    let progress = still ? 1 : 0
    let last = performance.now()
    const born = last
    let raf = 0
    let visible = false

    const rectOf = (): Rect => {
      const fw = frames.sleep.width * PX
      const fh = frames.sleep.height * PX
      return { left: x * w - fw / 2, top: y * h - fh / 2, w: fw, h: fh }
    }

    const tick = (now: number) => {
      const t = (now - born) / 1000
      const dt = Math.min(0.05, Math.max(0.008, (now - last) / 1000))
      last = now
      const r = el.getBoundingClientRect()
      progress = still ? 1 : Math.max(0, Math.min(1, (innerHeight - r.top) / (0.85 * r.height)))
      if (progress > 0.25 && launchedAt < 0) launchedAt = now
      const lift = still ? 1 : launchedAt < 0 ? 0 : Math.min(1, (now - launchedAt) / 1000 / LAUNCH)
      shown = still ? 1 : launchedAt < 0 ? 0 : Math.min(1, lift * 4)

      if (!still && lift < 1) {
        x = HOME.x + 0.04 * Math.sin(lift * Math.PI)
        y = 1.15 + (HOME.y - 1.15) * ease(lift)
        vx = vy = 0
      } else if (!still) {
        const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))
        if (pointer || sleeping.current || lift < 1) nextBeat = Math.max(nextBeat, now + 6000)
        else if (!beat && now > nextBeat) beat = { kind: Math.random() < 0.5 ? 'roll' : 'moon', at: now }
        if (beat && now - beat.at > 2600) {
          beat = null
          nextBeat = now + 7000 + Math.random() * 6000
        }
        const target = pointer && !sleeping.current ? { x: clamp(pointer.x, 0.1, 0.9), y: clamp(pointer.y, 0.12, 0.88) } : { ...HOME }
        // The moon sits at the top left; drift a little toward it while looking.
        if (beat?.kind === 'moon' && !pointer) {
          target.x -= 0.06
          target.y -= 0.05
        }
        target.x += 0.028 * Math.sin(0.45 * t) + 0.018 * Math.sin(0.19 * t + 1.7)
        target.y += 0.045 * Math.sin(0.62 * t + 0.8) + 0.03 * Math.sin(0.27 * t + 2.4)
        vx += ((target.x - x) * 0.12 - 0.8 * vx) * dt
        vy += ((target.y - y) * 0.12 - 0.8 * vy) * dt
        x += vx * dt
        y += vy * dt
        tilt += (Math.max(-8, Math.min(8, 55 * vx)) - tilt) * (1 - Math.exp(-4 * dt))
      }

      const avoid = shown > 0 ? rectOf() : null
      sky.current.frame(sctx, w, h, dt, progress, avoid, still, dot, shot)

      fctx.clearRect(0, 0, w, h)
      if (shown > 0) {
        const face = idleFace(now, 5)
        // Looking toward the pointer when there is one, glancing about when not.
        const look = pointer ? Math.sign(Math.round((pointer.x - x) * 8)) : beat?.kind === 'moon' ? -1 : (face.look ?? 0)
        const run = frames.loop[String(look)]
        const fps = lift < 1 || hovered ? FPS * 2.4 : FPS
        const f = sleeping.current && lift >= 1 ? frames.sleep : face.blink ? frames.blink : run[Math.floor(t * fps) % run.length]
        const fw = f.width * PX
        const fh = f.height * PX
        const bob = still || lift < 1 ? 0 : 4 * Math.sin(1.1 * t)
        const spun = spunAt < 0 || still ? 1 : Math.min(1, (now - spunAt) / 1000 / SPIN)
        fctx.fillStyle = shot
        // A dotted exhaust trail on the grid while it climbs, and a ring of sparks when it flips.
        if (lift < 1) {
          for (let i = 1; i < 12; i++) {
            const ty = y * h + fh / 2 + i * 9
            const r = 2.4 * (1 - i / 12) * (1 - lift * 0.5)
            if (r < 0.4 || ty > h) continue
            fctx.beginPath()
            fctx.arc(Math.round((x * w - fw * 0.3) / 9) * 9, Math.round(ty / 9) * 9, r, 0, Math.PI * 2)
            fctx.fill()
          }
        }
        if (spun < 1) {
          for (let i = 0; i < 8; i++) {
            const a = (i / 8) * Math.PI * 2
            const d = fw * 0.6 + ease(spun) * 26
            fctx.globalAlpha = 1 - spun
            fctx.beginPath()
            fctx.arc(x * w + Math.cos(a) * d, y * h + bob + Math.sin(a) * d, 1.8, 0, Math.PI * 2)
            fctx.fill()
          }
          fctx.globalAlpha = 1
        }
        fctx.save()
        fctx.globalAlpha = shown
        fctx.translate(x * w, y * h)
        const roll = beat?.kind === 'roll' && !still ? 360 * (0.5 - 0.5 * Math.cos(Math.min(1, (now - beat.at) / 2400) * Math.PI)) : 0
        fctx.rotate(((tilt + 360 * ease(spun) + roll) * Math.PI) / 180)
        fctx.translate(0, bob)
        fctx.drawImage(f, -fw / 2, -fh / 2, fw, fh)
        if (!still) {
          fctx.fillStyle = PALETTE.S
          // The frames carry three columns of margin on the left for the jet.
          for (const [sx, sy] of twinkles(Math.floor(t * TWINKLE_FPS))) fctx.fillRect(-fw / 2 + (sx + 3) * PX, -fh / 2 + sy * PX, PX, PX)
        }
        fctx.restore()
        const rr = rectOf()
        const place = `translate(${rr.left}px, ${rr.top + bob}px)`
        if (hit.current) {
          hit.current.style.transform = place
          hit.current.style.width = `${rr.w}px`
          hit.current.style.height = `${rr.h}px`
        }
        if (follow.current) {
          follow.current.style.transform = `translate(${x * w}px, ${rr.top + bob}px)`
          // Keep the speech bubble on screen when the fox drifts near an edge.
          const half = Math.min(170, 0.42 * w)
          follow.current.style.setProperty('--edge', `${Math.max(half, Math.min(w - half, x * w)) - x * w}px`)
        }
      }
    }
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      tick(now)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !still) raf = requestAnimationFrame(loop)
      else if (visible) {
        shown = 1
        tick(performance.now())
      }
    })
    io.observe(el)

    const click = (e: MouseEvent) => {
      if (still) return
      const r = el.getBoundingClientRect()
      if (hit.current?.contains(e.target as Node)) return
      sky.current.shoot(e.clientX - r.left, e.clientY - r.top, r.width)
    }
    el.addEventListener('click', click)

    return () => {
      ro.disconnect()
      io.disconnect()
      cancelAnimationFrame(raf)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerleave', leave)
      el.removeEventListener('click', click)
      button?.removeEventListener('pointerenter', enter)
      button?.removeEventListener('pointerleave', out)
      button?.removeEventListener('click', spin)
    }
  }, [])

  return (
    <div ref={stage} className="relative h-[420px] overflow-hidden md:h-[560px]">
      <canvas ref={skyCanvas} aria-hidden className="absolute inset-0 size-full" />
      <canvas ref={foxCanvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
      <button
        ref={hit}
        type="button"
        aria-label={label}
        onClick={() => poke.current()}
        className="absolute left-0 top-0 cursor-pointer rounded-full outline-offset-4"
      />
      {/* Speech bubble and sleep marks ride along above the fox. */}
      <div ref={follow} className="pointer-events-none absolute left-0 top-0">
        {children}
      </div>
    </div>
  )
}
