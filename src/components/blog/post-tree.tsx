'use client'

import { useEffect, useState } from 'react'
import type { Heading } from '@/lib/headings'

// The post's sticky sidebar: where you are in it (the heading in view is lit) and how far through you are.
export function PostTree({ title, toc, label, readTime, bodyId }: { title: string; toc: Heading[]; label: string; readTime: string; bodyId: string }) {
  const [active, setActive] = useState(toc[0]?.id)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const body = document.getElementById(bodyId)
    if (!body) return
    let frame = 0
    const update = () => {
      frame = 0
      const r = body.getBoundingClientRect()
      const span = r.height - window.innerHeight * 0.6
      setProgress(Math.min(1, Math.max(0, (window.innerHeight * 0.4 - r.top) / Math.max(1, span))))
      // The lit heading is the last one that has scrolled past the top third of the screen.
      let current = toc[0]?.id
      for (const h of toc) {
        const el = document.getElementById(h.id)
        if (el && el.getBoundingClientRect().top < window.innerHeight * 0.33) current = h.id
      }
      setActive(current)
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [toc, bodyId])

  const pct = Math.round(progress * 100)
  return (
    <div className="sticky top-24">
      <p className="text-[17px] font-semibold leading-snug">{title}</p>
      {toc.length > 1 && (
        <nav aria-label={label} className="mt-6">
          <p className="font-pixel text-[12px] text-ash">{label}</p>
          <ol className="mt-3 space-y-1.5 font-pixel text-[12px] leading-snug">
            {toc.map(h => (
              <li key={h.id} className={`flex gap-2 ${h.depth === 3 ? 'ps-4' : ''}`}>
                <span aria-hidden className={h.id === active ? 'text-flag' : 'text-ash'}>
                  └
                </span>
                <a href={`#${h.id}`} aria-current={h.id === active ? 'location' : undefined} className={h.id === active ? 'text-white' : 'text-ash hover:text-chalk'}>
                  {h.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
      <div className="mt-6 flex items-center gap-3" role="progressbar" aria-valuenow={pct} aria-valuemin={0} aria-valuemax={100} aria-label={readTime}>
        {/* Dithered like the rest of the site: a dense dot screen for read, a sparse one for unread. */}
        <div className="relative h-3 w-40 bg-[radial-gradient(circle,rgb(255_255_255/0.28)_0.7px,transparent_0.9px)] bg-[length:3px_3px]">
          <div className="absolute inset-y-0 start-0 bg-[radial-gradient(circle,var(--color-flag)_1px,transparent_1.1px)] bg-[length:3px_3px]" style={{ width: `${pct}%` }} />
        </div>
        <span className="font-pixel text-[12px] tabular-nums text-chalk">{pct}%</span>
      </div>
      <p className="mt-3 font-pixel text-[12px] text-ash">{readTime}</p>
    </div>
  )
}
