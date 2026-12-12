import { Photo } from '@/components/photo'
import { LifeField } from '@/components/life/life-field'

/**
 * Inner-page header: the page's path as a shell prompt, a dot-matrix title,
 * and a band of the same Game of Life that runs on the home page. A page about
 * people or places can put a photo there instead.
 */
export function PageHeader({
  path,
  title,
  lead,
  image,
  children
}: {
  path: string
  title: string
  lead?: React.ReactNode
  image?: { src: string; alt: string; focus?: [number, number]; video?: string; whole?: boolean }
  children?: React.ReactNode
}) {
  return (
    <header className="relative overflow-hidden border-b border-white/[0.08]">
      {image ? (
        <>
          {image.whole ? (
            // Shown uncropped, as a panel on the far side, so every corner of the clip stays in view.
            <div className="dot-edge relative aspect-[9/8] w-full md:absolute md:inset-y-0 md:end-0 md:aspect-auto md:w-[54%]">
              <img src={image.src} alt={image.alt} className="absolute inset-0 h-full w-full object-contain object-top md:object-right" />
              {image.video && (
                <video src={image.video} poster={image.src} autoPlay muted loop playsInline preload="metadata" aria-hidden className="absolute inset-0 h-full w-full object-contain object-top motion-reduce:hidden md:object-right" />
              )}
            </div>
          ) : (
            // The photo comes out of the footer sky's dot grid: dots under the title, the whole picture away from it.
            <div className="dot-emerge absolute inset-0">
              <Photo src={image.src} alt={image.alt} priority still sizes="100vw" focus={image.focus} className="!absolute inset-0 !rounded-none" />
              {image.video && (
                <video src={image.video} poster={image.src} autoPlay muted loop playsInline preload="metadata" aria-hidden className="absolute inset-0 h-full w-full object-cover motion-reduce:hidden" style={image.focus ? { objectPosition: `${image.focus[0] * 100}% ${image.focus[1] * 100}%` } : undefined} />
              )}
            </div>
          )}
          {!image.whole && (
            <>
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-basalt via-basalt/40 to-transparent" />
              <div className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-basalt/80 via-basalt/30 to-transparent md:block rtl:bg-gradient-to-l" />
            </>
          )}
        </>
      ) : (
        <>
          <LifeField flagSrc={null} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-basalt/40 via-basalt/90 to-basalt md:bg-gradient-to-r md:from-basalt md:via-basalt/85 md:to-basalt/10" />
        </>
      )}
      <div className={`pointer-events-none relative mx-auto max-w-7xl px-5 pb-14 md:pb-20 ${image?.whole ? 'pt-8 md:py-40' : image ? 'pt-48 md:pt-72' : 'pt-16 md:pt-24'}`}>
        <p className="font-pixel text-[12px] text-ash">
          <bdi dir="ltr">guest@hhs:<span className="text-flag">~{path}</span>$</bdi>
        </p>
        <h1 className="mt-5 max-w-4xl font-dot text-[clamp(3rem,8vw,7rem)] font-black leading-[0.86] tracking-[-0.01em] text-flag">{title}</h1>
        {lead && <p className="mt-6 max-w-xl text-lg leading-relaxed text-chalk">{lead}</p>}
        {children && <div className="pointer-events-auto mt-8">{children}</div>}
      </div>
    </header>
  )
}
