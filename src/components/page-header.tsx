import { LifeField } from '@/components/life/life-field'

/**
 * Inner-page header: the page's path as a shell prompt, a dot-matrix title,
 * and a band of the same Game of Life that runs on the home page.
 */
export function PageHeader({ path, title, lead, children }: { path: string; title: string; lead?: React.ReactNode; children?: React.ReactNode }) {
  return (
    <header className="relative overflow-hidden border-b border-white/[0.08]">
      <LifeField flagSrc={null} />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0a0a0b] via-[#0a0a0b]/85 to-[#0a0a0b]/10" />
      <div className="pointer-events-none relative mx-auto max-w-7xl px-5 pb-14 pt-16 md:pb-20 md:pt-24">
        <p className="font-pixel text-[12px] text-[#7d7a74]">
          guest@hhs:<span className="text-flag">~{path}</span>$
        </p>
        <h1 className="mt-5 max-w-4xl font-dot text-[clamp(3rem,8vw,7rem)] font-black leading-[0.86] tracking-[-0.01em] text-flag">{title}</h1>
        {lead && <p className="mt-6 max-w-xl text-lg leading-relaxed text-[#cfcabf]">{lead}</p>}
        {children && <div className="pointer-events-auto mt-8">{children}</div>}
      </div>
    </header>
  )
}
