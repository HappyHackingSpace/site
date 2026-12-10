'use client'

import { useEffect, useRef } from 'react'
import { simulate, SIZE, type Week } from '@/lib/spacetime-sim'

/**
 * Without WebGL the tower is shown from above: every cell lit by how many weeks
 * it was alive, and in flag yellow if it is alive this week.
 */
export function Footprint({ weeks }: { weeks: Week[] }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const { layers } = simulate(weeks)
    const alive = new Float32Array(SIZE * SIZE)
    for (const l of layers) for (let i = 0; i < alive.length; i++) alive[i] += l.cells[i]
    const now = layers.at(-1)?.cells
    const max = Math.max(1, ...alive)
    const px = 12
    cv.width = cv.height = SIZE * px
    for (let i = 0; i < alive.length; i++) {
      if (!alive[i]) continue
      const a = alive[i] / max
      ctx.fillStyle = now?.[i] ? 'rgba(255,216,43,0.95)' : `rgba(239,233,220,${0.04 + a * a * 0.4})`
      ctx.fillRect((i % SIZE) * px + 1, Math.floor(i / SIZE) * px + 1, px - 2, px - 2)
    }
  }, [weeks])
  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={`The tower seen from above: ${weeks.length} weeks of events and merged pull requests, folded into one grid. Yellow cells are alive this week.`}
      className="absolute left-1/2 top-[8%] aspect-square w-[min(80vw,26rem)] -translate-x-1/2 [image-rendering:pixelated] md:left-auto md:right-[6%] md:top-1/2 md:w-[min(34vw,28rem)] md:-translate-x-0 md:-translate-y-1/2"
    />
  )
}
