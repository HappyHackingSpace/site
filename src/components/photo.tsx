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
  focus = [0.5, 0.5],
  duo = false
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
  // People photos: our flag yellow over black, full colour on hover or focus, so faces read as one set.
  duo?: boolean
}) {
  const [fx, fy] = focus
  const motion = still ? '' : 'transition-transform duration-700 ease-out group-hover:scale-[1.04] group-focus-visible:scale-[1.04] hover:scale-[1.04] motion-reduce:transition-none'
  return (
    <div className={`group/photo relative overflow-hidden rounded-lg bg-void ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={75}
        priority={priority}
        className={`object-cover ${motion} ${duo ? 'contrast-110 grayscale transition-[filter,transform] group-hover:grayscale-0 group-hover/photo:grayscale-0 group-focus-visible:grayscale-0' : ''}`}
        style={{ objectPosition: `${fx * 100}% ${fy * 100}%` }}
      />
      {duo && (
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-flag mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0 group-hover/photo:opacity-0 group-focus-visible:opacity-0 motion-reduce:transition-none"
        />
      )}
    </div>
  )
}
