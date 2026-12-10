import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from '@/i18n/link'
import { rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { PageHeader } from '@/components/page-header'
import { formatDate } from '@/lib/events'
import { org, registry } from '@/lib/organization'

const UPDATED = new Date('2026-12-10T12:00:00+03:00')
const linkClass = 'text-white underline decoration-flag underline-offset-4'

type Section = { title: string } & Record<string, string | Record<string, string>>

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.legal.terms.meta
}

export default async function TermsPage() {
  const { t, lang } = await getT()
  const { shared } = t.legal
  const c = t.legal.terms
  const sections = Object.entries(c.sections as Record<string, Section>)
  const vars = { email: org.email, publicName: org.publicName, legalName: org.legalName, registry, address: org.address.lines.join(', ') }
  const tags = {
    b: (chunk: ReactNode) => <strong className="font-medium text-white">{chunk}</strong>,
    mail: (chunk: ReactNode) => <a href={`mailto:${org.email}`} className={linkClass}>{chunk}</a>,
    conduct: (chunk: ReactNode) => <Link href="/conduct" className={linkClass}>{chunk}</Link>,
    brand: (chunk: ReactNode) => <Link href="/brand" className={linkClass}>{chunk}</Link>,
    security: (chunk: ReactNode) => <Link href="/security" className={linkClass}>{chunk}</Link>
  }
  const text = (s: string) => rich(s, tags, vars)

  return (
    <>
      <PageHeader path="/terms" title={c.title} lead={c.lead} />
      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-16 lg:grid-cols-[20rem_1fr]">
        <aside className="h-fit space-y-8 lg:sticky lg:top-24">
          <div className="rounded-xl border border-flag/50 bg-flag/[0.06] p-6">
            <p className="font-pixel text-[12px] text-flag">{shared.note.title}</p>
            <p className="mt-3 text-chalk">{text(shared.note.body)}</p>
          </div>
          <nav>
            <p className="font-pixel text-[12px] text-ash">{shared.contents}</p>
            <ol className="mt-3 space-y-2">
              {sections.map(([id, s], i) => (
                <li key={id}>
                  <a href={`#${id}`} className="flex gap-3 text-dust hover:text-white">
                    <span className="font-pixel text-[12px] leading-6 text-flag">{String(i + 1).padStart(2, '0')}</span>
                    {s.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </aside>
        <article className="min-w-0 max-w-3xl">
          <p className="font-pixel text-[12px] text-ash">{rich(shared.updated, {}, { date: formatDate(UPDATED, { dateStyle: 'long' }, lang) })}</p>
          {sections.map(([id, { title, ...blocks }]) => (
            <section key={id} id={id} className="mt-12 scroll-mt-24 first-of-type:mt-8">
              <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
              {Object.entries(blocks).map(([k, b]) =>
                typeof b === 'string' ? (
                  <p key={k} className="mt-4 text-lg leading-relaxed text-chalk">{text(b)}</p>
                ) : (
                  <ul key={k} className="mt-4 space-y-3">
                    {Object.entries(b).map(([j, item]) => (
                      <li key={j} className="flex gap-3 text-lg leading-relaxed text-chalk">
                        <span aria-hidden className="mt-[0.7em] size-1.5 shrink-0 bg-flag" />
                        <span>{text(item)}</span>
                      </li>
                    ))}
                  </ul>
                )
              )}
            </section>
          ))}
        </article>
      </div>
    </>
  )
}
