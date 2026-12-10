'use client'

import Image from 'next/image'
import { useState } from 'react'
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
        className="aspect-video w-full rounded-xl border border-white/10"
      />
    )
  return (
    <button
      type="button"
      onClick={() => setOn(true)}
      aria-label={fmt(t.misc.video.play, { title })}
      className="group relative block aspect-video w-full overflow-hidden rounded-xl border border-white/10"
    >
      <Image
        src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
        alt=""
        fill
        sizes="(min-width: 1024px) 400px, (min-width: 768px) 50vw, 100vw"
        className="object-cover opacity-80 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0"
      />
      <span className="absolute inset-0 grid place-items-center">
        <span className="grid size-12 place-items-center rounded-full border border-flag/70 bg-basalt/70 text-flag backdrop-blur transition group-hover:scale-110 group-hover:bg-flag group-hover:text-basalt">
          <svg viewBox="0 0 10 10" className="ms-0.5 size-4 fill-current" aria-hidden>
            <path d="M1 0L10 5L1 10Z" />
          </svg>
        </span>
      </span>
    </button>
  )
}
