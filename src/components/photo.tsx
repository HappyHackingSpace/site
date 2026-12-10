'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

// Blocks the size of the oak's and the fox's pixels.
const BLOCK = 9
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * A community photo shown as a mosaic of big pixels that resolves into the
 * real photo: on hover or focus where there is a pointer, and as it scrolls
 * into view on touch screens. The mosaic is drawn from the image that already
 * loaded, so it costs no extra download, and only while the photo is on screen.
 */
export function Photo({
  src,
  alt,
  className = '',
  sizes = '(min-width: 768px) 33vw, 50vw',
  priority = false,
  still = false,
  focus = [0.5, 0.5]
}: {
  src: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
  // For backdrops under text: the mosaic stays and never resolves.
  still?: boolean
  // Which part of the photo to keep when it is cropped, as shares of its width and height.
  focus?: [number, number]
}) {
  const box = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  const [fx, fy] = focus

  useEffect(() => {
    const el = box.current
    const cv = canvas.current
    if (!el || !cv || !img) return
    const ctx = cv.getContext('2d')
    if (!ctx) return
    let block = BLOCK
    let target = BLOCK
    let raf = 0

    const draw = () => {
      const dpr = Math.min(2, devicePixelRatio || 1)
      const W = Math.max(1, Math.round(el.clientWidth * dpr))
      const H = Math.max(1, Math.round(el.clientHeight * dpr))
      if (cv.width !== W || cv.height !== H) {
        cv.width = W
        cv.height = H
      }
      // Fully resolved: hide the canvas and let the real image show.
      cv.style.opacity = block <= 1.05 ? '0' : '1'
      if (block <= 1.05) return
      const b = Math.max(1, block * dpr)
      const s = Math.max(W / img.naturalWidth, H / img.naturalHeight)
      const sw = W / s
      const sh = H / s
      const tw = Math.ceil(W / b)
      const th = Math.ceil(H / b)
      ctx.imageSmoothingEnabled = false
      ctx.clearRect(0, 0, W, H)
      ctx.drawImage(img, (img.naturalWidth - sw) * fx, (img.naturalHeight - sh) * fy, sw, sh, 0, 0, tw, th)
      ctx.drawImage(cv, 0, 0, tw, th, 0, 0, tw * b, th * b)
    }

    const animate = () => {
      cancelAnimationFrame(raf)
      const step = () => {
        const next = target < block ? Math.max(target, block * 0.8 - 0.15) : Math.min(target, block * 1.3 + 0.3)
        if (Math.abs(next - block) < 0.01) return
        block = next
        draw()
        raf = requestAnimationFrame(() => setTimeout(step, 40))
      }
      step()
    }
    const to = (b: number) => {
      target = b
      if (reducedMotion()) {
        block = b
        draw()
      } else animate()
    }

    draw()
    if (still) {
      const ro = new ResizeObserver(draw)
      ro.observe(el)
      return () => ro.disconnect()
    }
    const touch = window.matchMedia('(hover: none)').matches
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return
        draw()
        if (touch) setTimeout(() => to(1), 250)
      },
      { threshold: 0.4 }
    )
    io.observe(el)
    const ro = new ResizeObserver(draw)
    ro.observe(el)

    // Hover or keyboard focus on whatever the photo sits in, like a card link.
    const host = el.closest('a, button, [data-photo-host]') ?? el
    const on = () => to(1)
    const off = () => !touch && to(BLOCK)
    host.addEventListener('pointerenter', on)
    host.addEventListener('pointerleave', off)
    host.addEventListener('focusin', on)
    host.addEventListener('focusout', off)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      ro.disconnect()
      host.removeEventListener('pointerenter', on)
      host.removeEventListener('pointerleave', off)
      host.removeEventListener('focusin', on)
      host.removeEventListener('focusout', off)
    }
  }, [img, still, fx, fy])

  return (
    <div ref={box} className={`relative overflow-hidden rounded-lg bg-void ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} quality={75} priority={priority} className="object-cover" style={{ objectPosition: `${fx * 100}% ${fy * 100}%` }} onLoad={e => setImg(e.currentTarget)} />
      <canvas ref={canvas} aria-hidden className="pointer-events-none absolute inset-0 size-full" />
    </div>
  )
}
