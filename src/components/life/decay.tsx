'use client'

import { useEffect, useRef, useState } from 'react'
import { useI18n } from '@/i18n/client'
import { fmt } from '@/i18n/rich'

const CELL = 10

/**
 * Draws `text` as Game of Life cells, holds it for a beat, then lets it evolve.
 * Most text dies out or settles into still life: a fitting end for a missing page.
 */
export function Decay({ text }: { text: string }) {
  const t = useI18n().t.life.decay
  const ref = useRef<HTMLCanvasElement>(null)
  const [gen, setGen] = useState(0)
  const [pop, setPop] = useState(0)
  const [run, setRun] = useState(0)

  useEffect(() => {
    const canvas = ref.current!
    const ctx = canvas.getContext('2d')!
    const w = Math.floor(canvas.clientWidth / CELL)
    const h = Math.floor(canvas.clientHeight / CELL)
    canvas.width = w * CELL * devicePixelRatio
    canvas.height = h * CELL * devicePixelRatio
    ctx.scale(devicePixelRatio, devicePixelRatio)

    const family = getComputedStyle(document.body).getPropertyValue('--font-geist-sans').trim() || 'monospace'
    let alive = true
    let timer = 0
    let cells = new Uint8Array(w * h)
    let g = 0

    // A heavy sans rasterizes into clean cells; it has to be loaded before canvas can use it.
    void document.fonts
      .load(`800 40px ${family}`)
      .catch(() => null)
      .then(() => alive && start())

    function start() {
    // Rasterize the text at cell resolution.
    const off = document.createElement('canvas')
    off.width = w
    off.height = h
    const o = off.getContext('2d')!
    const size = Math.min(h * 0.8, (w * 1.6) / text.length)
    o.font = `800 ${size}px ${family}, sans-serif`
    o.textAlign = 'center'
    o.textBaseline = 'middle'
    o.fillStyle = '#fff'
    o.fillText(text, w / 2, h / 2)
    const px = o.getImageData(0, 0, w, h).data
    for (let i = 0; i < w * h; i++) cells[i] = px[i * 4 + 3] > 110 ? 1 : 0

    draw()
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    timer = window.setTimeout(tick, 2600)
    }

    function draw() {
      ctx.clearRect(0, 0, w * CELL, h * CELL)
      let n = 0
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++)
          if (cells[y * w + x]) {
            n++
            ctx.fillStyle = g === 0 ? '#ffd82b' : `rgba(255,216,43,${Math.max(0.35, 1 - g / 160)})`
            ctx.fillRect(x * CELL, y * CELL, CELL - 1, CELL - 1)
          }
      setGen(g)
      setPop(n)
      return n
    }
    function step() {
      const next = new Uint8Array(w * h)
      let changed = false
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          let n = 0
          for (let dy = -1; dy <= 1; dy++)
            for (let dx = -1; dx <= 1; dx++) {
              if (!dx && !dy) continue
              const yy = y + dy, xx = x + dx
              if (yy >= 0 && yy < h && xx >= 0 && xx < w) n += cells[yy * w + xx]
            }
          const v = cells[y * w + x] ? (n === 2 || n === 3 ? 1 : 0) : n === 3 ? 1 : 0
          next[y * w + x] = v
          if (v !== cells[y * w + x]) changed = true
        }
      cells = next
      g++
      return changed
    }

    function tick() {
      if (!alive) return
      const changed = step()
      const n = draw()
      if (changed && n > 0 && g < 600) timer = window.setTimeout(tick, 70)
    }
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [text, run])

  return (
    <div>
      <canvas ref={ref} className="h-[42vh] min-h-64 w-full" aria-label={text} role="img" />
      <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-2 font-pixel text-[12px] text-ash">
        <span>{fmt(t.generation, { n: gen })}</span>
        <span>{fmt(t.alive, { n: pop })}</span>
        <button type="button" onClick={() => setRun(r => r + 1)} className="text-flag hover:underline">
          {t.reseed}
        </button>
      </div>
    </div>
  )
}
