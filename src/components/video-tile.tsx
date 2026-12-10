'use client'

import { useState } from 'react'
import { Photo } from '@/components/photo'
import { useI18n } from '@/i18n/client'
import { fmt } from '@/i18n/rich'

/**
 * The thumbnail comes through our own image proxy, so nothing reaches YouTube
 * until someone presses play.
 */
export function VideoTile({ id, title }: { id: string; title: string }) {
  const { t } = useI18n()
  const [on, setOn] = useState(false)
  if (on)
    return (
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
        title={title}
        allow="autoplay; fullscreen; picture-in-picture"
        allowFullScreen
        className="aspect-video w-full rounded-lg"
      />
    )
  return (
    <button
      type="button"
      onClick={() => setOn(true)}
      aria-label={fmt(t.misc.video.play, { title })}
      className="group relative block w-full"
    >
      <Photo src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" className="aspect-video w-full" sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw" />
      <span className="pointer-events-none absolute inset-0 grid place-items-center">
        <span className="grid size-12 place-items-center rounded-full border border-white/20 bg-basalt/70 text-flag backdrop-blur transition group-hover:scale-110 group-hover:border-flag group-hover:bg-flag group-hover:text-basalt">
          <svg viewBox="0 0 10 10" className="ms-0.5 size-4 fill-current" aria-hidden>
            <path d="M1 0L10 5L1 10Z" />
          </svg>
        </span>
      </span>
    </button>
  )
}
