'use client'

import { getImageProps } from 'next/image'
import { useEffect, useRef, useState } from 'react'

// 4x4 Bayer matrix for ordered dithering.
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16)

/**
 * A community photo shown as a two-tone dither in flag yellow. Under the
 * cursor a lens reveals the real photo.
 */
export function DitherPhoto({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  const canvas = useRef<HTMLCanvasElement>(null)
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null)

  // A resized copy from the image optimizer: the originals are camera-sized.
  const { props: small } = getImageProps({ src, alt, width: 640, height: 640, quality: 70 })

  useEffect(() => {
    const c = canvas.current
    if (!c) return
    let img: HTMLImageElement | null = null
    // Dither only once the photo is about to scroll into view.
    const io = new IntersectionObserver(
      entries => {
        if (!entries.some(e => e.isIntersecting) || img) return
        io.disconnect()
        img = new Image()
        img.src = small.src
        img.onload = () => draw(img!)
      },
      { rootMargin: '400px' }
    )
    io.observe(c)
    return () => io.disconnect()

    function draw(img: HTMLImageElement) {
      const c = canvas.current
      if (!c) return
      // Dither at about half the displayed size so the dots read as dots.
      const k = Math.min(1, Math.max(c.clientWidth, 120) / 2 / img.naturalWidth)
      const w = Math.round(img.naturalWidth * k), h = Math.round(img.naturalHeight * k)
      c.width = w
      c.height = h
      const ctx = c.getContext('2d', { willReadFrequently: true })!
      ctx.drawImage(img, 0, 0, w, h)
      const d = ctx.getImageData(0, 0, w, h)
      for (let y = 0; y < h; y++)
        for (let x = 0; x < w; x++) {
          const i = (y * w + x) * 4
          const lum = (0.299 * d.data[i] + 0.587 * d.data[i + 1] + 0.114 * d.data[i + 2]) / 255
          const on = lum > BAYER[(y % 4) * 4 + (x % 4)]
          d.data[i] = on ? 255 : 10
          d.data[i + 1] = on ? 216 : 10
          d.data[i + 2] = on ? 43 : 11
        }
      ctx.putImageData(d, 0, 0)
    }
  }, [small.src])

  return (
    <figure
      className={`relative overflow-hidden rounded-lg bg-basalt ${className}`}
      onPointerMove={e => {
        const r = e.currentTarget.getBoundingClientRect()
        setLens({ x: e.clientX - r.left, y: e.clientY - r.top })
      }}
      onPointerLeave={() => setLens(null)}
    >
      <canvas ref={canvas} aria-hidden="true" className="size-full object-cover [image-rendering:pixelated]" />
      {/* eslint-disable-next-line @next/next/no-img-element -- revealed through a CSS mask that follows the cursor */}
      <img
        src={small.src}
        srcSet={small.srcSet}
        sizes="(min-width: 1024px) 25vw, 50vw"
        loading="lazy"
        alt={alt}
        className="absolute inset-0 size-full object-cover transition-opacity duration-300"
        style={{
          opacity: lens ? 1 : 0,
          maskImage: lens ? `radial-gradient(circle 110px at ${lens.x}px ${lens.y}px, #000 60%, transparent 100%)` : undefined
        }}
      />
    </figure>
  )
}
