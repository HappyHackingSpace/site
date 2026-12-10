import Image from 'next/image'

/** A community photo, as it was taken. */
export function Photo({ src, alt, className = '', sizes = '(min-width: 768px) 33vw, 50vw', priority = false }: { src: string; alt: string; className?: string; sizes?: string; priority?: boolean }) {
  return (
    <div className={`relative overflow-hidden rounded-lg bg-void ${className}`}>
      <Image src={src} alt={alt} fill sizes={sizes} quality={75} priority={priority} className="object-cover" />
    </div>
  )
}
