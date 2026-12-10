import { Photo } from '@/components/photo'
import { LifeField } from '@/components/life/life-field'

/**
 * Inner-page header: the page's path as a shell prompt, a dot-matrix title,
 * and a band of the same Game of Life that runs on the home page. A page about
 * people can put a photo there instead, on the same dot screen photos use.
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
  image?: { src: string; alt: string; focus?: [number, number] }
  children?: React.ReactNode
}) {
  return (
    <header className="relative overflow-hidden border-b border-white/[0.08]">
      {image ? (
        <>
          <Photo src={image.src} alt={image.alt} priority still sizes="100vw" focus={image.focus} className="!absolute inset-0 !rounded-none opacity-70" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-basalt via-basalt/70 to-basalt/10" />
        </>
      ) : (
        <>
          <LifeField flagSrc={null} />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-basalt/40 via-basalt/90 to-basalt md:bg-gradient-to-r md:from-basalt md:via-basalt/85 md:to-basalt/10" />
        </>
      )}
      <div className={`pointer-events-none relative mx-auto max-w-7xl px-5 pb-14 md:pb-20 ${image ? 'pt-48 md:pt-72' : 'pt-16 md:pt-24'}`}>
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
