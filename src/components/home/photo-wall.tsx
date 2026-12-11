'use client'

import { useEffect, useRef } from 'react'

const YELLOW = '#ffd82b'
const FACE = '/flag-face.svg'
const COLS = 10 // the wall starts as COLS x ROWS big tiles, then splits some to fit everyone
const ROWS = 4
const GAP = 2

type Tile = { x: number; y: number; s: number }

// One tile per person: start from big tiles and split random ones in four until
// everyone has a place. Any tile left over stays bare yellow wall.
function layout(n: number) {
  let tiles: Tile[] = []
  for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) tiles.push({ x, y, s: 1 })
  while (tiles.length < n) {
    const biggest = Math.max(...tiles.map(t => t.s))
    const pool = tiles.filter(t => t.s === biggest)
    const t = pool[Math.floor(Math.random() * pool.length)]
    const h = t.s / 2
    tiles = tiles.filter(o => o !== t).concat([
      { x: t.x, y: t.y, s: h },
      { x: t.x + h, y: t.y, s: h },
      { x: t.x, y: t.y + h, s: h },
      { x: t.x + h, y: t.y + h, s: h }
    ])
  }
  return tiles
}

const shuffle = <T,>(a: T[]) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Everyone who built HHS on GitHub, each once, with the HHS face drawn across
 * them. A new arrangement on every visit; it grows as people join.
 */
export function PhotoWall({ faces, label }: { faces: string[]; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const people = shuffle([...faces])
    const tiles = shuffle(layout(people.length))
    const imgs = people.map(src => {
      const im = new Image()
      im.referrerPolicy = 'no-referrer'
      im.src = src
      return im
    })
    const logo = new Image()
    logo.src = FACE

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth, h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.fillStyle = YELLOW
      ctx.fillRect(0, 0, w, h)
      // Scale by height so a narrow screen crops the sides and keeps the face whole.
      const cell = h / ROWS, ox = (w - COLS * cell) / 2
      tiles.forEach((t, i) => {
        const x = Math.round(ox + t.x * cell + GAP / 2), y = Math.round(t.y * cell + GAP / 2)
        const s = Math.round(t.s * cell - GAP)
        const im = imgs[i]
        if (!im) return
        if (im.complete && im.naturalWidth) {
          const m = Math.min(im.naturalWidth, im.naturalHeight)
          ctx.drawImage(im, (im.naturalWidth - m) / 2, (im.naturalHeight - m) / 2, m, m, x, y, s, s)
        } else {
          ctx.fillStyle = '#18181a'
          ctx.fillRect(x, y, s, s)
        }
      })
      if (!logo.complete || !logo.naturalWidth) return
      // The face in thick yellow lines: stamped round a small circle to widen them.
      const lh = h * 0.92, lw = (lh * 255.12) / 210.64, lx = (w - lw) / 2, ly = (h - lh) / 2
      const r = h * 0.012
      const off = document.createElement('canvas')
      off.width = canvas.width
      off.height = canvas.height
      const g = off.getContext('2d')!
      g.setTransform(dpr, 0, 0, dpr, 0, 0)
      for (let a = 0; a < 24; a++) g.drawImage(logo, lx + Math.cos((a / 24) * Math.PI * 2) * r, ly + Math.sin((a / 24) * Math.PI * 2) * r, lw, lh)
      g.drawImage(logo, lx, ly, lw, lh)
      g.globalCompositeOperation = 'source-in'
      g.fillStyle = YELLOW
      g.fillRect(0, 0, w, h)
      ctx.save()
      ctx.shadowColor = 'rgba(0,0,0,0.35)'
      ctx.shadowBlur = 12
      ctx.drawImage(off, 0, 0, w, h)
      ctx.restore()
    }

    const ro = new ResizeObserver(draw)
    ro.observe(canvas)
    logo.onload = draw
    for (const im of imgs) im.onload = draw
    return () => ro.disconnect()
  }, [faces])

  return (
    <canvas ref={ref} role="img" aria-label={label} data-photo-wall className="block aspect-[5/2] w-full max-md:aspect-[4/3]">
      {label}
    </canvas>
  )
}
