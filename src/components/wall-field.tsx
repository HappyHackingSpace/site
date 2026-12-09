'use client'

import { useEffect, useRef } from 'react'

// Diyarbakır's city walls carry 82 towers; each one becomes a column of
// points on a slowly turning ring, lit by the pointer.
const TOWERS = 82
const ROWS = 14

type Tower = { angle: number; radius: number; height: number; heat: number }

function buildTowers(): Tower[] {
  return Array.from({ length: TOWERS }, (_, i) => {
    const angle = (i / TOWERS) * Math.PI * 2
    // The old city is not a circle: a squashed, lumpy loop reads truer.
    const radius =
      1 + 0.09 * Math.sin(angle * 3 + 0.6) + 0.05 * Math.cos(angle * 5 + 1.3)
    const height = 0.45 + 0.55 * Math.abs(Math.sin(i * 12.9898) % 1)
    return { angle, radius, height, heat: 0 }
  })
}

export function WallField({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const towers = buildTowers()
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
    const pointer = { x: -1e4, y: -1e4 }
    let width = 0
    let height = 0
    let frame = 0
    let start = performance.now()

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      width = canvas.clientWidth
      height = canvas.clientHeight
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (reduced.matches) draw(performance.now())
    }

    const draw = (now: number) => {
      const t = reduced.matches ? 0 : (now - start) / 1000
      ctx.clearRect(0, 0, width, height)

      const cx = width / 2
      const cy = height * 0.58
      const rx = Math.min(width * 0.46, 620)
      const ry = rx * 0.32
      const pillar = Math.min(height * 0.32, 200)
      const spin = t * 0.04

      const points = towers.map(tw => {
        const a = tw.angle + spin
        const x = cx + Math.cos(a) * rx * tw.radius
        const y = cy + Math.sin(a) * ry * tw.radius
        const depth = (Math.sin(a) + 1) / 2
        return { tw, x, y, depth }
      })
      points.sort((p, q) => p.depth - q.depth)

      for (const { tw, x, y, depth } of points) {
        const d = Math.hypot(pointer.x - x, pointer.y - (y - pillar * 0.4))
        const target = Math.max(0, 1 - d / 180)
        tw.heat += (target - tw.heat) * 0.08

        const h = pillar * tw.height * (0.55 + depth * 0.45) * (1 + tw.heat * 0.35)
        const size = 1 + depth * 1.6
        for (let r = 0; r < ROWS; r++) {
          const k = r / (ROWS - 1)
          const py = y - k * h
          // A traveling pulse runs around the ring like a packet on a bus.
          const pulse = Math.max(
            0,
            Math.cos(tw.angle * 6 - t * 1.4 + k * 0.8) - 0.92
          ) * 12
          const glow = Math.min(1, tw.heat + pulse * 0.6)
          const alpha = (0.12 + depth * 0.5) * (1 - k * 0.55) + glow * 0.5
          ctx.fillStyle =
            glow > 0.05
              ? `rgba(255, 216, 43, ${Math.min(1, alpha)})`
              : `rgba(235, 231, 223, ${alpha})`
          ctx.fillRect(x - size / 2, py - size / 2, size, size)
        }
      }

      if (!reduced.matches) frame = requestAnimationFrame(draw)
    }

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
    }
    const onLeave = () => {
      pointer.x = -1e4
      pointer.y = -1e4
    }
    const restart = () => {
      cancelAnimationFrame(frame)
      start = performance.now()
      frame = requestAnimationFrame(draw)
    }

    resize()
    frame = requestAnimationFrame(draw)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove)
    document.addEventListener('pointerleave', onLeave)
    reduced.addEventListener('change', restart)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('pointerleave', onLeave)
      reduced.removeEventListener('change', restart)
    }
  }, [])

  return <canvas ref={ref} aria-hidden className={className} />
}
