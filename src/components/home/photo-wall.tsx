'use client'

import { useEffect, useRef } from 'react'
import grid from '@/lib/wall-layout.json'

// The face is bare wall between the tiles, in the logo's yellow.
const WALL = '#ffd82b'

/**
 * Everyone who built HHS on GitHub as one wall, packed around the HHS face so
 * the face is the bare wall between them: tiles shrink as they near its lines,
 * the way the framed collages in hackerspaces are built.
 */
export function PhotoWall({ faces, label }: { faces: string[]; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return

    // A new order on every visit, so everyone gets their turn in the big tiles.
    const order = [...faces]
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1))
      ;[order[i], order[j]] = [order[j], order[i]]
    }
    const imgs = order.map(src => {
      const im = new Image()
      im.referrerPolicy = 'no-referrer'
      im.src = src
      return im
    })
    // Neighbours sit close together in the list, so stepping through the people
    // by a stride that shares nothing with their count keeps repeats apart.
    const step = [7, 11, 13, 17].find(p => faces.length % p) ?? 1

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
        const im = faces.length ? imgs[(i * step) % faces.length] : null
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
