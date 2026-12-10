'use client'

import { useMemo } from 'react'
import { COLS, paths, PALETTE, ROWS, type Face, type Pose } from './sprites'

type Props = Face & { pose: Pose; size?: number; flip?: boolean; className?: string; label?: string }

export function Fox({ pose, size = 72, flip, className, label, ...face }: Props) {
  const { look, blink, ear, swish } = face
  const d = useMemo(() => paths(pose, { look, blink, ear, swish }), [pose, look, blink, ear, swish])
  return (
    <svg
      viewBox={`0 0 ${COLS} ${ROWS}`}
      width={size}
      height={(size * ROWS) / COLS}
      shapeRendering="crispEdges"
      className={className}
      style={flip ? { transform: 'scaleX(-1)' } : undefined}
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
