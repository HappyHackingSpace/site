'use client'

import { useEffect, useRef } from 'react'

const CELL = 11
const STEP_MS = 110
const FLAG = '#ffd82b'

// The hacker emblem: a glider moving down and to the right.
const GLIDER = [
  [1, 0],
  [2, 1],
  [0, 2],
  [1, 2],
  [2, 2]
]

type Dir = [1 | -1, 1 | -1]

/**
 * Conway's Game of Life with the HHS flag pinned into it. The flag never
 * changes; gliders launch from its edge, and the visitor can draw live cells
 * that join the simulation.
 */
export function LifeField({ flagSrc = '/flag.svg', align = 0.72 }: { flagSrc?: string | null; align?: number }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')!
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    let cols = 0, rows = 0
    let cells = new Uint8Array(0)
    let next = new Uint8Array(0)
    // Frames since a cell died, so dead cells leave a short afterglow.
    let trail = new Uint8Array(0)
    let pinned = new Uint8Array(0)
    let flagBox = { x: 0, y: 0, w: 0, h: 0 }
    let raf = 0, last = 0, launched = 0, visible = true
    const flag = new Image()

    const idx = (x: number, y: number) => y * cols + x
    const inside = (x: number, y: number) => x >= 0 && y >= 0 && x < cols && y < rows

    const place = (x: number, y: number, [dx, dy]: Dir) => {
      for (const [gx, gy] of GLIDER) {
        const px = x + (dx === 1 ? gx : 2 - gx)
        const py = y + (dy === 1 ? gy : 2 - gy)
        if (inside(px, py) && !pinned[idx(px, py)]) cells[idx(px, py)] = 1
      }
    }

    const launch = () => {
      if (!flagSrc) {
        // No flag: gliders enter from anywhere on the right half.
        place(Math.floor(cols * (0.45 + Math.random() * 0.5)), Math.floor(Math.random() * rows), [Math.random() < 0.5 ? 1 : -1, Math.random() < 0.5 ? 1 : -1])
        return
      }
      const dirs: Dir[] = [[1, 1], [-1, 1], [1, -1], [-1, -1]]
      const d = dirs[Math.floor(Math.random() * 4)]
      const { x, y, w, h } = flagBox
      const along = Math.random()
      // Start just outside the flag on the side the glider is heading to.
      const gx = d[0] === 1 ? x + w + 1 : x - 4
      const gy = d[1] === 1 ? y + Math.floor(h * along) : y + Math.floor(h * along) - 3
      place(gx, gy, d)
    }

    const rasterFlag = () => {
      if (!flag.complete || !cols) return
      pinned = new Uint8Array(cols * rows)
      const fw = Math.min(Math.round(cols * (cols > 70 ? 0.34 : 0.62)), 52)
      const fh = Math.round(fw * (flag.naturalHeight / flag.naturalWidth || 0.826))
      const fx = Math.round(cols * (cols > 70 ? align : 0.5) - fw / 2)
      const fy = Math.round(cols > 70 ? rows * 0.42 - fh / 2 : rows * 0.2 - fh / 2)
      flagBox = { x: fx, y: fy, w: fw, h: fh }
      // Supersample each cell 4x4 and keep it when most of it is flag yellow,
      // so the eyes and mouth survive the drop to a coarse grid.
      const SS = 4
      const off = document.createElement('canvas')
      off.width = fw * SS
      off.height = fh * SS
      const o = off.getContext('2d', { willReadFrequently: true })!
      o.drawImage(flag, 0, 0, fw * SS, fh * SS)
      const px = o.getImageData(0, 0, fw * SS, fh * SS).data
      for (let y = 0; y < fh; y++)
        for (let x = 0; x < fw; x++) {
          let yellow = 0
          for (let sy = 0; sy < SS; sy++)
            for (let sx = 0; sx < SS; sx++) {
              const i = ((y * SS + sy) * fw * SS + x * SS + sx) * 4
              if (px[i + 3] > 128 && px[i] > 160 && px[i + 1] > 140 && px[i + 2] < 120) yellow++
            }
          if (yellow > SS * SS * 0.55 && inside(fx + x, fy + y)) pinned[idx(fx + x, fy + y)] = 1
        }
    }

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2)
      const w = canvas.clientWidth, h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      cols = Math.ceil(w / CELL)
      rows = Math.ceil(h / CELL)
      cells = new Uint8Array(cols * rows)
      next = new Uint8Array(cols * rows)
      trail = new Uint8Array(cols * rows)
      rasterFlag()
      if (!flagSrc)
        // A sparse random soup on the right, so the band is alive from the first frame.
        for (let y = 0; y < rows; y++)
          for (let x = Math.floor(cols * 0.5); x < cols; x++) if (Math.random() < 0.12) cells[idx(x, y)] = 1
      for (let i = 0; i < 6; i++) launch()
      draw()
    }

    const step = () => {
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          let n = 0
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++) {
              if (!dx && !dy) continue
              const nx = x + dx, ny = y + dy
              if (inside(nx, ny)) n += cells[idx(nx, ny)]
            }
          const i = idx(x, y)
          const alive = cells[i] ? n === 2 || n === 3 : n === 3
          next[i] = alive && !pinned[i] ? 1 : 0
          trail[i] = next[i] ? 0 : cells[i] ? 1 : trail[i] && trail[i] < 6 ? trail[i] + 1 : 0
        }
      ;[cells, next] = [next, cells]
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.clientWidth, canvas.clientHeight)
      const s = CELL - 2
      ctx.fillStyle = 'rgba(255,255,255,0.035)'
      for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) ctx.fillRect(x * CELL + 4, y * CELL + 4, 1, 1)
      for (let y = 0; y < rows; y++)
        for (let x = 0; x < cols; x++) {
          const i = idx(x, y)
          if (pinned[i]) {
            ctx.fillStyle = FLAG
          } else if (cells[i]) {
            ctx.fillStyle = '#efe9dc'
          } else if (trail[i]) {
            ctx.fillStyle = `rgba(255,216,43,${0.32 - trail[i] * 0.05})`
          } else continue
          ctx.fillRect(x * CELL + 1, y * CELL + 1, s, s)
        }
    }

    const loop = (t: number) => {
      raf = requestAnimationFrame(loop)
      if (!visible || document.hidden) return
      if (t - last > STEP_MS) {
        last = t
        step()
        if (t - launched > 1400) {
          launched = t
          launch()
        }
      }
      draw()
    }

    let drawing = false
    const paint = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect()
      const x = Math.floor((e.clientX - r.left) / CELL)
      const y = Math.floor((e.clientY - r.top) / CELL)
      // An R-pentomino: five cells that keep evolving for over a thousand generations.
      for (const [dx, dy] of [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]])
        if (inside(x + dx, y + dy) && !pinned[idx(x + dx, y + dy)]) cells[idx(x + dx, y + dy)] = 1
      if (still) draw()
    }
    let lastPaint = 0
    const onMove = (e: PointerEvent) => {
      const now = performance.now()
      if ((drawing || e.pointerType === 'mouse') && now - lastPaint > 70) {
        lastPaint = now
        paint(e)
      }
    }
    const onDown = (e: PointerEvent) => {
      drawing = true
      paint(e)
    }
    const onUp = () => (drawing = false)

    const host = canvas.parentElement!
    host.addEventListener('pointermove', onMove)
    host.addEventListener('pointerdown', onDown)
    addEventListener('pointerup', onUp)
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting))
    io.observe(canvas)
    flag.onload = () => {
      rasterFlag()
      draw()
    }
    if (flagSrc) flag.src = flagSrc
    if (!still) raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      host.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerdown', onDown)
      removeEventListener('pointerup', onUp)
    }
  }, [flagSrc, align])

  return <canvas ref={ref} aria-hidden="true" className="absolute inset-0 size-full touch-pan-y" />
}
