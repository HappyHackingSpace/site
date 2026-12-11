'use client'

import { useEffect, useRef, useState } from 'react'

// The archive's photos, cropped square and packed into one sprite so the wall
// is a single download. Built from the event archive with location data removed.
const SPRITE = '/photos/mosaic.webp'
const SHEET = { cols: 16, rows: 9, count: 143 }
const COLS = 16
const ROWS = 9
const MOBILE_ROWS = 6

const bg = (n: number) => {
  const i = n % SHEET.count
  return {
    backgroundImage: `url(${SPRITE})`,
    backgroundSize: `${SHEET.cols * 100}% ${SHEET.rows * 100}%`,
    backgroundPosition: `${((i % SHEET.cols) / (SHEET.cols - 1)) * 100}% ${(Math.floor(i / SHEET.cols) / (SHEET.rows - 1)) * 100}%`
  }
}

/**
 * Every photo the community has, as one wall with the logo drawn across it,
 * like the framed photo collages hackerspaces hang by the door. Now and then a
 * tile flips over to another photo, the way the departure
 * board flips; pointing at a tile brings it forward.
 */
export function PhotoWall({ label }: { label: string }) {
  const [order, setOrder] = useState(() => Array.from({ length: COLS * ROWS }, (_, i) => i))
  const [flipping, setFlipping] = useState<number | null>(null)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id = 0
    let visible = false
    let next = COLS * ROWS
    const flip = () => {
      if (!visible) return
      const at = Math.floor(Math.random() * COLS * ROWS)
      setFlipping(at)
      // Swap the photo while the tile is edge-on, then turn it back.
      setTimeout(() => {
        setOrder(o => o.map((v, i) => (i === at ? next++ : v)))
        setFlipping(null)
      }, 220)
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      clearInterval(id)
      if (visible) id = window.setInterval(flip, 1400)
    })
    io.observe(el)
    return () => {
      io.disconnect()
      clearInterval(id)
    }
  }, [])

  return (
    <div ref={ref} role="img" aria-label={label} data-photo-wall className="relative overflow-hidden rounded-xl border border-white/10 bg-void">
      <div className="grid grid-cols-8 gap-px md:grid-cols-16">
        {order.map((n, i) => (
          <div
            key={i}
            style={bg(n)}
            className={`aspect-square brightness-[0.62] saturate-[0.85] transition-[transform,filter] duration-200 hover:relative hover:z-10 hover:scale-[2.2] hover:brightness-100 hover:saturate-100 hover:shadow-2xl ${flipping === i ? '[transform:rotateX(90deg)]' : ''} ${i >= 8 * MOBILE_ROWS ? 'max-md:hidden' : ''}`}
          />
        ))}
      </div>
      {/* eslint-disable-next-line @next/next/no-img-element -- the logo's lines only, drawn over the photos */}
      <img src="/flag-lines.svg" alt="" className="pointer-events-none absolute left-1/2 top-1/2 h-[86%] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_0_10px_rgba(0,0,0,0.7)]" />
    </div>
  )
}
