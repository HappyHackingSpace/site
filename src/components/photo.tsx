import Image from 'next/image'

/**
 * A community photo as it was taken, in full colour. It leans in a little on
 * hover or focus of whatever it sits in, like a card link.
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
  // For backdrops under text: no hover movement.
  still?: boolean
  // Which part of the photo to keep when it is cropped, as shares of its width and height.
  focus?: [number, number]
}) {
  const [fx, fy] = focus
  const motion = still ? '' : 'transition-transform duration-700 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04] hover:scale-[1.04] motion-reduce:transition-none'
  return (
    <div className={`relative overflow-hidden rounded-lg bg-void ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} quality={75} priority={priority} className={`object-cover ${motion}`} style={{ objectPosition: `${fx * 100}% ${fy * 100}%` }} />
    </div>
  )
}
