'use client'

import { useEffect, useRef, useState } from 'react'
import { icons, type IconName } from '@/lib/pixel-icons'

/**
 * A 16x16 pixel icon that plays its frames while the nearest link or button
 * around it is hovered or focused, and rests on its first frame otherwise.
 */
export function PixelIcon({ name, className = 'size-8', playing, fps = 9 }: { name: IconName; className?: string; playing?: boolean; fps?: number }) {
  const frames = icons[name]
  const ref = useRef<SVGSVGElement>(null)
  const [hover, setHover] = useState(false)
  const [i, setI] = useState(0)
  const active = playing ?? hover

  useEffect(() => {
    const host = ref.current?.closest('a, button, [data-pixel-host]')
    if (!host || playing !== undefined) return
    const on = () => setHover(true)
    const off = () => setHover(false)
    host.addEventListener('pointerenter', on)
    host.addEventListener('pointerleave', off)
    host.addEventListener('focusin', on)
    host.addEventListener('focusout', off)
    return () => {
      host.removeEventListener('pointerenter', on)
      host.removeEventListener('pointerleave', off)
      host.removeEventListener('focusin', on)
      host.removeEventListener('focusout', off)
    }
  }, [playing])

  useEffect(() => {
    if (!active || frames.length < 2 || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setI(n => (n + 1) % frames.length), 1000 / fps)
    return () => {
      clearInterval(id)
      setI(0)
    }
  }, [active, frames.length, fps])

  // The resting frame is the last one for icons that build up to a picture,
  // so the still icon already says what it is.
  const frame = frames[active ? i : rest(name, frames.length)]
  return (
    <svg ref={ref} viewBox="0 0 16 16" shapeRendering="crispEdges" className={className} aria-hidden>
      {frame.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === '.' ? null : <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="currentColor" opacity={c === '+' ? 0.35 : 1} />
        )
      )}
    </svg>
  )
}

const BUILDS: IconName[] = ['bone', 'sprout', 'features']
const rest = (name: IconName, n: number) => (BUILDS.includes(name) ? n - 1 : 0)
