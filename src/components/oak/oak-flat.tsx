'use client'

import { useEffect, useRef } from 'react'
import { growOak } from '@/lib/oak'
import type { Week } from '@/lib/spacetime-sim'
import { useI18n } from '@/i18n/client'
import { fmt } from '@/i18n/rich'

const COLOR = { trunk: '#5a4a3a', limb: '#5a4a3a', root: '#41362c', acorn: '#e0a030', leaf: '#ffd82b' }

/** Without WebGL the oak is drawn from the side, nearest voxels last. */
export function OakFlat({ weeks }: { weeks: Week[] }) {
  const t = useI18n().t.oak
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const cv = ref.current
    const ctx = cv?.getContext('2d')
    if (!cv || !ctx) return
    const { voxels } = growOak(weeks)
    const xs = voxels.map(v => v.x)
    const ys = voxels.map(v => v.y)
    const minX = Math.min(...xs)
    const maxY = Math.max(...ys)
    const px = 8
    cv.width = (Math.max(...xs) - minX + 3) * px
    cv.height = (maxY - Math.min(...ys) + 3) * px
    for (const v of [...voxels].sort((a, b) => a.z - b.z)) {
      ctx.fillStyle = COLOR[v.part]
      ctx.fillRect((v.x - minX + 1) * px, (maxY - v.y + 1) * px, px - 1, px - 1)
    }
  }, [weeks])
  return (
    <canvas
      ref={ref}
      role="img"
      aria-label={fmt(t.flatAria, { weeks: weeks.length })}
      className="absolute left-1/2 top-[6%] w-[min(86vw,28rem)] -translate-x-1/2 [image-rendering:pixelated] md:left-auto md:right-[5%] rtl:md:left-[5%] rtl:md:right-auto md:top-1/2 md:w-[min(44vw,40rem)] md:-translate-x-0 md:-translate-y-1/2"
    />
  )
}
