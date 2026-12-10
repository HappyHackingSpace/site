'use client'

import { useEffect, useMemo, useState } from 'react'
import { COLS, idleFace, paths, PALETTE, ROWS, type Face, type Pose } from './sprites'

type Props = Face & { pose: Pose; size?: number; flip?: boolean; className?: string; label?: string; alive?: boolean; seed?: number }

/** The fox. `alive` gives a sitting fox its idle life; face props passed in still win. */
export function Fox({ pose, size = 72, flip, className, label, alive = false, seed = 0, ...face }: Props) {
  const [now, setNow] = useState(0)
  const idle = alive && pose === 'sit'
  useEffect(() => {
    if (!idle || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setNow(performance.now()), 100)
    return () => clearInterval(id)
  }, [idle])
  const life = idle && now ? idleFace(now, seed) : null
  const look = face.look ?? life?.look
  const blink = face.blink || life?.blink
  const ear = face.ear || life?.ear
  const swish = face.swish ?? life?.swish
  const d = useMemo(() => paths(pose, { look, blink, ear, swish }), [pose, look, blink, ear, swish])
  return (
    <svg
      viewBox={`0 0 ${COLS} ${ROWS}`}
      width={size}
      height={(size * ROWS) / COLS}
      shapeRendering="crispEdges"
      className={className}
      style={{ transform: `${flip ? 'scaleX(-1) ' : ''}translateY(${life?.bob ? -size / COLS / 2 : 0}px)` }}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {Object.entries(d).map(([c, p]) => (
        <path key={c} d={p} fill={PALETTE[c]} />
      ))}
    </svg>
  )
}
