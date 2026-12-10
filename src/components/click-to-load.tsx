'use client'

import { useState } from 'react'

/**
 * Third-party players set cookies as soon as they load, so they wait for a
 * click. Until then the frame is a quiet placeholder.
 */
export function ClickToLoad({ src, title, label, note }: { src: string; title: string; label: string; note: string }) {
  const [on, setOn] = useState(false)
  if (on) return <iframe src={src} title={title} allowFullScreen allow="autoplay; fullscreen" className="aspect-video w-full" />
  return (
    <button
      type="button"
      onClick={() => setOn(true)}
      className="group flex aspect-video w-full flex-col items-center justify-center gap-3 bg-[radial-gradient(circle_at_center,rgb(255_216_43/0.08),transparent_60%)]"
    >
      <span className="grid size-16 place-items-center rounded-full border border-flag/60 text-flag transition group-hover:scale-110 group-hover:bg-flag group-hover:text-basalt">
        <svg viewBox="0 0 10 10" className="ms-1 size-5 fill-current" aria-hidden>
          <path d="M1 0L10 5L1 10Z" />
        </svg>
      </span>
      <span className="font-medium">{label}</span>
      <span className="font-pixel text-[11px] text-ash">{note}</span>
    </button>
  )
}
