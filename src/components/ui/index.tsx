import type { ReactNode } from 'react'
import Link from '@/i18n/link'

// The site's shared vocabulary. Every page builds its body from these so
// headings, panels, labels and lists look the same everywhere. See AGENTS.md.

export const text = {
  h2: 'text-[clamp(1.9rem,3.6vw,3rem)] font-semibold leading-[1.02] tracking-[-0.04em] text-balance',
  h3: 'text-xl font-semibold tracking-tight',
  lead: 'text-lg leading-relaxed text-dust',
  body: 'leading-relaxed text-dust',
  label: 'font-pixel text-[12px] text-ash',
  link: 'underline decoration-white/25 underline-offset-4 hover:text-white hover:decoration-flag'
} as const

/** A page section: a hairline, its heading, an optional count and lead, then the content. */
export function Section({
  id,
  kicker,
  title,
  lead,
  count,
  action,
  children,
  className = ''
}: {
  id?: string
  // A short label above the title saying what kind of section this is.
  kicker?: ReactNode
  title?: ReactNode
  lead?: ReactNode
  count?: number
  action?: ReactNode
  children?: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`mx-auto max-w-7xl scroll-mt-24 px-5 pt-24 md:pt-32 ${className}`}>
      {(title || lead) && (
        <header className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4 border-t border-white/[0.08] pt-8">
          <div className="max-w-3xl">
            {kicker && <p className={`mb-3 ${text.label}`}>{kicker}</p>}
            {title && (
              <h2 className={text.h2}>
                {title}
                {count !== undefined && <span className="ms-3 align-top font-pixel text-[13px] font-normal tracking-normal text-ash">{count}</span>}
              </h2>
            )}
            {lead && <p className={`mt-4 max-w-2xl ${text.lead}`}>{lead}</p>}
          </div>
          {action}
        </header>
      )}
      {children && <div className={title || lead ? 'mt-10' : ''}>{children}</div>}
    </section>
  )
}

const panel = (dashed: boolean) => `rounded-xl border p-6 ${dashed ? 'border-dashed border-white/15' : 'border-white/10'}`

/** A bordered panel. `dashed` marks a place waiting to be filled; `href` makes the whole panel a link. */
export function Panel({
  children,
  dashed = false,
  className = '',
  as: Tag = 'div',
  href
}: {
  children: ReactNode
  dashed?: boolean
  className?: string
  as?: 'div' | 'li' | 'aside' | 'article' | 'section'
  href?: string
}) {
  if (href) {
    const cls = `group block ${panel(dashed)} transition-colors hover:border-white/30 ${className}`
    return /^(https?:|mailto:)/.test(href) ? (
      <a href={href} className={cls}>
        {children}
      </a>
    ) : (
      <Link href={href} className={cls}>
        {children}
      </Link>
    )
  }
  return <Tag className={`${panel(dashed)} ${className}`}>{children}</Tag>
}

/** A reading column with a sticky sidebar, for long documents people jump around in. */
export function DocLayout({ aside, children }: { aside: ReactNode; children: ReactNode }) {
  return (
    <Section>
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-[20rem_1fr]">
        <aside className="h-fit min-w-0 space-y-6 lg:sticky lg:top-24">{aside}</aside>
        <div className="min-w-0 max-w-3xl">{children}</div>
      </div>
    </Section>
  )
}

/** A seat nobody has taken yet, drawn as a glider waiting to move in. */
export function EmptySeat({ className = 'size-14' }: { className?: string }) {
  return (
    <svg viewBox="0 0 3 3" className={`shrink-0 rounded-full border border-dashed border-white/15 p-4 text-shade ${className}`} aria-hidden>
      {[[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]].map(([x, y]) => (
        <rect key={`${x}${y}`} x={x} y={y} width="0.86" height="0.86" fill="currentColor" />
      ))}
    </svg>
  )
}

/** Small mono label above a value or a group. Sentence case, never caps. */
export function Label({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`${text.label} ${className}`}>{children}</p>
}

/** A list whose markers are single lit cells. */
export function Bullets({ items, className = '' }: { items: ReactNode[]; className?: string }) {
  return (
    <ul className={`space-y-3 ${className}`}>
      {items.map((item, i) => (
        <li key={i} className={`flex gap-3 ${text.body}`}>
          <span aria-hidden className="mt-[0.6em] size-1.5 shrink-0 bg-flag" />
          <span className="min-w-0">{item}</span>
        </li>
      ))}
    </ul>
  )
}

/** A number or time in the dot-matrix face: the only place besides titles Doto appears. */
export function Num({ children, className = 'text-5xl' }: { children: ReactNode; className?: string }) {
  return <span className={`font-dot font-black leading-none tabular-nums text-flag ${className}`}>{children}</span>
}

/** The one loud block a page may have: flag yellow, a dot-matrix line and what to do about it. */
export function Statement({ label, title, children, className = '' }: { label?: ReactNode; title: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-flag p-8 text-basalt md:p-14 ${className}`}>
      {label && <p className="mb-4 font-pixel text-[12px] text-basalt/70">{label}</p>}
      <h2 className="font-dot text-[clamp(2.2rem,5.5vw,5rem)] font-black leading-[0.9]">{title}</h2>
      {children && <div className="mt-6 max-w-2xl text-lg">{children}</div>}
    </div>
  )
}

/** Primary and secondary actions. Pills, like the nav's join button. */
export const button = {
  primary: 'inline-flex items-center gap-2 rounded-full bg-flag px-5 py-2.5 font-medium text-basalt hover:bg-white',
  secondary: 'inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-medium hover:border-white',
  // Inside a Statement, where yellow would vanish into the block.
  onFlag: 'inline-flex items-center gap-2 rounded-full bg-basalt px-5 py-2.5 font-medium text-white hover:bg-black/80',
  onFlagSecondary: 'inline-flex items-center gap-2 rounded-full border border-black/25 px-5 py-2.5 font-medium hover:border-black'
} as const
