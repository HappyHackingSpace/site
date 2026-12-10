import type { ReactNode } from 'react'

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
  title,
  lead,
  count,
  action,
  children,
  className = ''
}: {
  id?: string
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

/** A bordered panel. `dashed` marks a place waiting to be filled. */
export function Panel({ children, dashed = false, className = '', as: Tag = 'div' }: { children: ReactNode; dashed?: boolean; className?: string; as?: 'div' | 'li' | 'aside' | 'article' }) {
  return <Tag className={`rounded-xl border p-6 ${dashed ? 'border-dashed border-white/15' : 'border-white/10'} ${className}`}>{children}</Tag>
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
export function Statement({ title, children, className = '' }: { title: ReactNode; children?: ReactNode; className?: string }) {
  return (
    <div className={`rounded-2xl bg-flag p-8 text-basalt md:p-14 ${className}`}>
      <p className="font-dot text-[clamp(2.2rem,5.5vw,5rem)] font-black leading-[0.9]">{title}</p>
      {children && <div className="mt-6 max-w-2xl text-lg">{children}</div>}
    </div>
  )
}

/** Primary and secondary actions. Pills, like the nav's join button. */
export const button = {
  primary: 'inline-flex items-center gap-2 rounded-full bg-flag px-5 py-2.5 font-medium text-basalt hover:bg-white',
  secondary: 'inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-2.5 font-medium hover:border-white'
} as const
