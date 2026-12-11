'use client'

import { useEffect, useRef } from 'react'
import grid from '@/lib/wall-layout.json'

// Approved archive photos, cropped square and packed into one sprite so the wall is one download.
const SPRITE = { src: '/photos/mosaic.webp', cols: 16, tile: 112 }
const FLAG = '#ffd82b'
// Tiles at least this share of the width always get a photo; smaller ones are mostly faces.
const BIG = 0.03
const ASPECT = grid.w / grid.h

export type Face = { src: string; name: string }
type Tile = { x: number; y: number; s: number; face: number | null; photo: number; flipAt: number; swapped: boolean }

/**
 * Everyone who built HHS, as one wall: contributors, the team and photos from
 * the events, packed around the logo so the logo is the space between them.
 * Every so often a tile turns over to someone else; pointing at one brings it
 * forward with its name.
 */
export function PhotoWall({ faces, photos, version, label }: { faces: Face[]; photos: number; version: string; label: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const sprite = new Image()
    if (photos) sprite.src = `${SPRITE.src}?v=${version}`
    const imgs = faces.map(f => {
      const im = new Image()
      im.referrerPolicy = 'no-referrer'
      im.src = f.src
      return im
    })

    const tiles: Tile[] = grid.tiles.map(([px, py, ps], i) => ({
      x: px / grid.w,
      y: py / grid.h,
      s: ps / grid.w,
      // With no photos approved yet, faces fill every tile.
      face: faces.length && (!photos || (ps / grid.w < BIG && i % 4 !== 3)) ? i % faces.length : null,
      photo: photos ? i % photos : 0,
      flipAt: 0,
      swapped: false
    }))

    let hover: Tile | null = null
    // Layout x and s are shares of the wall's width, y of its height. Scaling by
    // height means a narrow screen crops the sides and keeps the logo whole.
    let w = 0, h = 0, full = 0, ox = 0

    const fit = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      full = h * ASPECT
      ox = (w - full) / 2
    }

    const source = (t: Tile): [CanvasImageSource, number, number, number] | null => {
      const im = t.face === null ? null : imgs[t.face]
      if (im?.complete && im.naturalWidth) {
        const m = Math.min(im.naturalWidth, im.naturalHeight)
        return [im, (im.naturalWidth - m) / 2, (im.naturalHeight - m) / 2, m]
      }
      if (!sprite.complete || !sprite.naturalWidth) return null
      return [sprite, (t.photo % SPRITE.cols) * SPRITE.tile, Math.floor(t.photo / SPRITE.cols) * SPRITE.tile, SPRITE.tile]
    }

    const centre = (t: Tile) => [ox + (t.x + t.s / 2) * full, t.y * h + (t.s * full) / 2] as const

    const drawTile = (t: Tile, now: number, grow = 1) => {
      const [cx, cy] = centre(t)
      // Whole-pixel edges shared with the neighbours, or the yellow shows through as hairlines.
      let x = Math.round(ox + t.x * full), y = Math.round(t.y * h)
      let dw = Math.round(ox + (t.x + t.s) * full) - x, dh = Math.round(t.y * h + t.s * full) - y
      if (grow !== 1) {
        dw = dh = t.s * full * grow
        x = cx - dw / 2
        y = cy - dh / 2
      }
      // A flip squashes the tile to its edge and back, like a card turning over.
      const p = t.flipAt ? Math.min(1, (now - t.flipAt) / 520) : 0
      const sq = dh * Math.abs(Math.cos(p * Math.PI))
      y += (dh - sq) / 2
      const src = source(t)
      if (!src) {
        ctx.fillStyle = '#1b1a18'
        ctx.fillRect(x, y, dw, sq)
        return
      }
      const [im, sx, sy, sm] = src
      ctx.drawImage(im, sx, sy, sm, sm, x, y, dw, sq)
    }

    const flipping = new Set<Tile>()
    const draw = (now: number) => {
      for (const t of flipping) {
        const p = (now - t.flipAt) / 520
        // Edge-on, halfway through, the tile turns into someone else.
        if (p >= 0.5 && !t.swapped) {
          t.swapped = true
          if (t.face !== null) t.face = (t.face + 7) % faces.length
          if (photos) t.photo = (t.photo + 37) % photos
        }
        if (p >= 1) {
          t.flipAt = 0
          flipping.delete(t)
        }
      }
      ctx.fillStyle = FLAG
      ctx.fillRect(0, 0, w, h)
      for (const t of tiles) if (t !== hover) drawTile(t, now)
      if (!hover) return
      const t = hover
      const grow = Math.max(2.2, 104 / (t.s * full))
      ctx.save()
      ctx.shadowColor = 'rgba(0,0,0,0.55)'
      ctx.shadowBlur = 28
      drawTile(t, now, grow)
      ctx.restore()
      const name = t.face === null ? null : faces[t.face].name
      if (!name) return
      const [cx, cy] = centre(t)
      ctx.font = '600 13px system-ui, sans-serif'
      const tw = ctx.measureText(name).width + 16
      const lx = Math.min(Math.max(cx - tw / 2, 6), w - tw - 6)
      const ly = Math.min(cy + (t.s * full * grow) / 2 + 6, h - 28)
      ctx.fillStyle = '#0b0b0a'
      ctx.fillRect(lx, ly, tw, 22)
      ctx.fillStyle = '#efe9dc'
      ctx.fillText(name, lx + 8, ly + 15)
    }

    let raf = 0
    const tick = (now: number) => {
      raf = 0
      draw(now)
      if (flipping.size) raf = requestAnimationFrame(tick)
    }
    const redraw = () => {
      if (!raf) raf = requestAnimationFrame(tick)
    }

    const move = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      const px = (e.clientX - r.left - ox) / full
      const py = (e.clientY - r.top) / h
      const t = tiles.find(t => px >= t.x && px < t.x + t.s && py >= t.y && py < t.y + t.s * ASPECT) ?? null
      if (t === hover) return
      hover = t
      redraw()
    }
    const leave = () => {
      hover = null
      redraw()
    }

    let timer = 0
    const io = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (!e.isIntersecting || still) return
      timer = window.setInterval(() => {
        const t = tiles[Math.floor(Math.random() * tiles.length)]
        if (t === hover || flipping.has(t)) return
        t.flipAt = performance.now()
        t.swapped = false
        flipping.add(t)
        redraw()
      }, 240)
    })

    const ro = new ResizeObserver(() => {
      fit()
      redraw()
    })
    ro.observe(canvas)
    io.observe(canvas)
    sprite.onload = redraw
    for (const im of imgs) im.onload = redraw
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerleave', leave)
    return () => {
      ro.disconnect()
      io.disconnect()
      clearInterval(timer)
      cancelAnimationFrame(raf)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerleave', leave)
    }
  }, [faces, photos, version])

  return (
    <canvas ref={ref} role="img" aria-label={label} data-photo-wall className="block aspect-[8/3] w-full rounded-xl max-md:aspect-[8/5]">
      {label}
    </canvas>
  )
}
