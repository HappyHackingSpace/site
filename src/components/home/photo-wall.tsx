'use client'

import { useEffect, useRef } from 'react'
import grid from '@/lib/wall-layout.json'

// The face's lines are bare wall between the tiles, in the logo's yellow.
const WALL = '#ffd82b'

const shuffle = <T,>(a: T[]) => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[a[i], a[j]] = [a[j], a[i]]
  }
  return a
}

/**
 * Everyone who built HHS on GitHub as one wall, with the HHS face left as bare
 * wall between them, like a framed collage round its mark. The biggest tiles
 * each show someone different; only the specks at the lines' edges repeat,
 * spread far apart.
 * A new arrangement on every visit.
 */
export function PhotoWall({ faces, label }: { faces: string[]; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    const imgs = shuffle([...faces]).map(src => {
      const im = new Image()
      im.referrerPolicy = 'no-referrer'
      im.src = src
      return im
    })

    // Biggest tiles first, each to whoever has been used least, then whoever's
    // nearest copy is furthest away.
    const who = new Array<number>(grid.tiles.length).fill(-1)
    const spots: [number, number][][] = imgs.map(() => [])
    const order = grid.tiles.map((_, i) => i).sort((a, b) => grid.tiles[b][2] - grid.tiles[a][2])
    for (const i of order) {
      if (!imgs.length) break
      const [x, y, s] = grid.tiles[i]
      const cx = x + s / 2, cy = y + s / 2
      let best = 0, bestUses = Infinity, bestFar = -1
      spots.forEach((at, p) => {
        const far = at.length ? Math.min(...at.map(([a, b]) => Math.hypot(a - cx, b - cy))) : Infinity
        if (at.length < bestUses || (at.length === bestUses && far > bestFar)) [best, bestUses, bestFar] = [p, at.length, far]
      })
      who[i] = best
      spots[best].push([cx, cy])
    }

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const w = canvas.clientWidth, h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      // Scale by height so a narrow screen crops the sides and keeps the face whole.
      const k = h / grid.h, ox = (w - grid.w * k) / 2
      ctx.fillStyle = WALL
      ctx.fillRect(0, 0, w, h)
      grid.tiles.forEach(([tx, ty, ts], i) => {
        // Whole-pixel edges shared with the neighbours, or the wall shows through as hairlines.
        const x = Math.round(ox + tx * k), y = Math.round(ty * k)
        const dw = Math.round(ox + (tx + ts) * k) - x, dh = Math.round((ty + ts) * k) - y
        const im = who[i] >= 0 ? imgs[who[i]] : null
        if (im?.complete && im.naturalWidth) {
          const m = Math.min(im.naturalWidth, im.naturalHeight)
          ctx.drawImage(im, (im.naturalWidth - m) / 2, (im.naturalHeight - m) / 2, m, m, x, y, dw, dh)
        } else {
          ctx.fillStyle = '#18181a'
          ctx.fillRect(x, y, dw, dh)
        }
      })
    }

    const ro = new ResizeObserver(draw)
    ro.observe(canvas)
    for (const im of imgs) im.onload = draw
    return () => ro.disconnect()
  }, [faces])

  return (
    <canvas ref={ref} role="img" aria-label={label} data-photo-wall className="block aspect-[5/2] w-full max-md:aspect-[4/3]">
      {label}
    </canvas>
  )
}
