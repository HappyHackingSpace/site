'use client'

import { useEffect, useRef, useSyncExternalStore } from 'react'
import { namedTheme, seasonTheme, type Theme } from '@/lib/season'

const KEY = 'hhs:theme'
const EVENT = 'hhs:theme'

// Browser policy can deny storage, and then even naming it throws. The theme is optional: carry on without.
const safely = <T,>(act: () => T): T | null => {
  try {
    return act()
  } catch {
    return null
  }
}
const stored = (store: 'sessionStorage' | 'localStorage') => safely(() => namedTheme(window[store].getItem(KEY)))
// The choice when storage would not take it: it lasts until the page is left.
let unsaved: Theme | null = null
const linked = () => namedTheme(new URLSearchParams(location.search).get('theme'))

// Who decides the theme, first to last: a `?theme=` link, which holds for the
// tab; the reader's own choice, made with the terminal's `snow`; the site's
// NEXT_PUBLIC_THEME; and the calendar.
function read(): Theme {
  return linked() ?? stored('sessionStorage') ?? stored('localStorage') ?? unsaved ?? namedTheme(process.env.NEXT_PUBLIC_THEME) ?? seasonTheme(new Date())
}

function subscribe(onChange: () => void) {
  addEventListener(EVENT, onChange)
  addEventListener('storage', onChange)
  return () => {
    removeEventListener(EVENT, onChange)
    removeEventListener('storage', onChange)
  }
}

// The server can't know the reader's month or choice, so it renders the main theme.
/** The theme the reader is seeing. Winter is snow, the frozen lake and the fox in its beanie. */
export const useTheme = () => useSyncExternalStore(subscribe, read, (): Theme => 'main')

/** Sets the reader's own theme, or with `null` hands the choice back to the site and the calendar. Returns the theme now showing. */
export function chooseTheme(theme: Theme | null): Theme {
  const saved = safely(() => {
    if (theme) localStorage.setItem(KEY, theme)
    else localStorage.removeItem(KEY)
    sessionStorage.removeItem(KEY)
    return true
  })
  unsaved = saved ? null : theme
  dispatchEvent(new Event(EVENT))
  return read()
}

/** The theme now showing, for the terminal. */
export const currentTheme = read

/** Switches the winter theme on or off and returns the theme now showing, for the terminal's `snow`. */
export const toggleSnow = () => chooseTheme(read() === 'winter' ? 'main' : 'winter')

/**
 * Keeps a `?theme=` link's theme for the rest of the tab's visit, so it
 * survives the next click, and takes it out of the address so a later choice
 * in the terminal isn't overruled by it.
 */
function useLinkedTheme() {
  useEffect(() => {
    const theme = linked()
    if (!theme) return
    if (!safely(() => (sessionStorage.setItem(KEY, theme), true))) unsaved = theme
    const url = new URL(location.href)
    url.searchParams.delete('theme')
    history.replaceState(history.state, '', url)
  }, [])
}

// Flakes live on a fixed dot grid and step from dot to dot, so the snow reads
// like the Doto type. Four depths, from slow, small and many to fast, big and few.
const SPACING = 9
const STEP_MS = 80
type Fall = { density: number; layers: { v: number; wind: number; share: number; tone: number; seed: number }[] }
const SNOW: Fall = {
  density: 0.018,
  layers: [
    { v: 2.4, wind: 0.25, share: 0.4, tone: 0.16, seed: 81 },
    { v: 3.6, wind: 0.4, share: 0.25, tone: 0.32, seed: 82 },
    { v: 5, wind: 0.55, share: 0.12, tone: 0.52, seed: 83 },
    { v: 6.6, wind: 0.75, share: 0.05, tone: 0.66, seed: 84 }
  ]
}
// Spring's blossom: far fewer than the snow, falling slowly and carried a long way sideways.
const PETALS: Fall = {
  density: 0.005,
  layers: [
    { v: 1.1, wind: 1.6, share: 0.45, tone: 0.2, seed: 85 },
    { v: 1.7, wind: 2.3, share: 0.35, tone: 0.45, seed: 86 },
    { v: 2.4, wind: 3.1, share: 0.2, tone: 0.66, seed: 87 }
  ]
}
// Autumn's leaves: few, and the wind has them more than gravity does.
const LEAVES: Fall = {
  density: 0.004,
  layers: [
    { v: 1.3, wind: 3.4, share: 0.45, tone: 0.2, seed: 95 },
    { v: 1.9, wind: 4.6, share: 0.35, tone: 0.45, seed: 96 },
    { v: 2.6, wind: 6, share: 0.2, tone: 0.66, seed: 97 }
  ]
}
/** What drifts down every page in a theme, if anything does. */
const FALLS: Partial<Record<Theme, Fall>> = { winter: SNOW, spring: PETALS, autumn: LEAVES }

/** A stable pseudo-random number in [0, 1) for a grid cell. */
export function hash(x: number, y: number, seed: number) {
  let h = (0x165667b1 * x + 0x27d4eb2f * y + 69069 * seed) | 0
  h = Math.imul(h ^ (h >>> 13), 0x4bf19f61)
  return ((h ^ (h >>> 16)) >>> 0) / 0x100000000
}

export const smoothstep = (from: number, to: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - from) / (to - from)))
  return k * k * (3 - 2 * k)
}

/** The depth of the flake at a grid cell at time t, or 0 for none. Nearer layers win. */
function flake(fall: Fall, col: number, row: number, t: number) {
  for (let i = fall.layers.length - 1; i >= 0; i--) {
    const { v, wind, share, tone, seed } = fall.layers[i]
    const x = col - Math.floor(t * wind)
    // Each column falls at its own speed and starts at its own height.
    const y = row - Math.floor(t * v * (0.75 + 0.5 * hash(x, 3, seed)) + 97 * hash(x, 5, seed))
    if (hash(x, y, seed) < fall.density * share) return tone
  }
  return 0
}

function surface(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d')!
  const size = () => {
    const dpr = Math.min(2, devicePixelRatio || 1)
    canvas.width = Math.max(1, canvas.clientWidth * dpr)
    canvas.height = Math.max(1, canvas.clientHeight * dpr)
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
  }
  size()
  return { ctx, size }
}

/** Snow over every page in winter, settling out where the fox's night sky begins. */
export function Snow() {
  const fall = FALLS[useTheme()]
  useLinkedTheme()
  const back = useRef<HTMLCanvasElement>(null)
  const front = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    if (!fall || !back.current || !front.current) return
    const b = back.current
    const f = front.current
    const behind = surface(b)
    const over = surface(f)
    let t = 0

    const draw = () => {
      const w = b.clientWidth
      const h = b.clientHeight
      const ctx = behind.ctx
      // Snow thins out inside the footer's sky and is gone before the city.
      const floor = document.querySelector('[data-snow-floor]')?.getBoundingClientRect()
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = getComputedStyle(document.documentElement).getPropertyValue('--color-ash').trim()
      const small = SPACING * 0.15
      const big = SPACING * 0.267
      ctx.beginPath()
      // Rows are counted from the top of the document so the grid scrolls with the page.
      for (let row = Math.floor(scrollY / SPACING), y = row * SPACING - scrollY + SPACING / 2; y < h; row++, y += SPACING) {
        const keep = floor ? smoothstep(0.62, 0.36, (y - floor.top) / floor.height) : 1
        if (!keep) break
        for (let col = 0, x = SPACING / 2; x < w; col++, x += SPACING) {
          const tone = flake(fall, col, row, t)
          if (!tone || hash(col, row, 95) >= keep) continue
          const r = tone > 0.4 ? big : small
          ctx.moveTo(x + r, y)
          ctx.arc(x, y, r, 0, Math.PI * 2)
        }
      }
      ctx.fill()
      // The top strip moves to the front canvas so the snow falls over the nav, not behind it.
      const nav = document.querySelector('header')?.getBoundingClientRect().bottom ?? 0
      const strip = Math.min(h, f.clientHeight, Math.max(0, nav))
      over.ctx.clearRect(0, 0, w, f.clientHeight)
      if (strip > 0) {
        over.ctx.drawImage(b, 0, 0, b.width, (strip * b.height) / h, 0, 0, w, strip)
        ctx.clearRect(0, 0, w, strip)
      }
    }

    const resize = () => {
      behind.size()
      over.size()
      draw()
    }
    draw()
    addEventListener('scroll', draw, { passive: true })
    addEventListener('resize', resize)

    // A still snowfall for readers who ask for less motion.
    let frame = 0
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
      let last = 0
      // Stepped at 80ms, like a dot-matrix sign, rather than at the display's rate.
      const tick = (now: number) => {
        if (now - last > STEP_MS && !document.hidden) {
          t += Math.min(0.2, (now - last) / 1000)
          last = now
          draw()
        }
        frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(now => {
        last = now
        frame = requestAnimationFrame(tick)
      })
    }
    return () => {
      cancelAnimationFrame(frame)
      removeEventListener('scroll', draw)
      removeEventListener('resize', resize)
    }
  }, [fall])

  if (!fall) return null
  return (
    <>
      {/* Behind the page, so it never crosses the text. */}
      <canvas ref={back} aria-hidden className="pointer-events-none fixed inset-0 -z-10 size-full opacity-45" />
      {/* In front of the nav, which is the only place the strip is drawn. */}
      <canvas ref={front} aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[41] h-[140px] w-full opacity-45" />
    </>
  )
}
