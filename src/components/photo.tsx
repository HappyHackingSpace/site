import Image from 'next/image'

// The dot screen: the same LED matrix the footer draws Amed on. Each 4px cell
// leaves a round hole for the photo to shine through.
const SCREEN = 'bg-[radial-gradient(circle_at_center,transparent_1.1px,rgb(10_10_11/0.9)_1.7px)] bg-[length:4px_4px]'

/**
 * A community photo shown on the dot screen in monochrome. Pointing at it
 * (or focusing what it sits in) lifts the screen and brings the colour back;
 * on touch screens, which cannot hover, the colour shows from the start.
 */
export function Photo({
  src,
  alt,
  className = '',
  sizes = '(min-width: 768px) 33vw, 50vw',
  priority = false,
  still = false
}: {
  src: string
  alt: string
  className?: string
  sizes?: string
  priority?: boolean
  // For backdrops nobody points at: keep the screen, skip the hover reveal.
  still?: boolean
}) {
  return (
    <div className={`group/photo relative overflow-hidden rounded-lg bg-void ${className}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        quality={75}
        priority={priority}
        className={`object-cover grayscale-[0.85] brightness-90 contrast-110 transition-[filter] duration-500 ease-out [@media(hover:none)]:grayscale-0 ${still ? '' : 'group-hover/photo:grayscale-0 group-hover/photo:brightness-100 group-focus-within/photo:grayscale-0'}`}
      />
      <span
        aria-hidden
        className={`pointer-events-none absolute inset-0 ${SCREEN} transition-opacity duration-500 ease-out ${still ? '' : 'group-hover/photo:opacity-0 group-focus-within/photo:opacity-0'}`}
      />
    </div>
  )
}
