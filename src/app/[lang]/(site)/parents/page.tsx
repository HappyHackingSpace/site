import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { linkClass, RulesList } from '@/components/care/rules-list'
import { PageHeader } from '@/components/page-header'
import { org, registry } from '@/lib/organization'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.care.parents.meta
}

const h2 = 'text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]'
const label = 'font-pixel text-[12px] text-flag'

export default async function ParentsPage() {
  const { t, city } = await getT()
  const p = t.care.parents
  const identity = fmt(t.common.footer.identity, { publicName: org.publicName, legalName: org.legalName, registry })
  const mail = (c: ReactNode) => <a href={`mailto:${org.email}`} className={linkClass}>{c}</a>
  return (
    <>
      <PageHeader path="/parents" title={p.title} lead={p.lead} />

      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-20 md:grid-cols-2">
        <div>
          <p className={label}>{p.what.label}</p>
          <h2 className={`mt-4 ${h2}`}>{p.what.title}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-dust">{fmt(p.what.body, { city, identity })}</p>
          <p className="mt-5 border-s-2 border-flag ps-4 text-[17px] leading-relaxed text-chalk">{p.what.hacking}</p>
        </div>
        <div>
          <p className={label}>{p.do.label}</p>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight">{p.do.title}</h2>
          <ul className="mt-6 grid gap-3 text-[17px]">
            {Object.values(p.do.items).map(l => (
              <li key={l} className="flex gap-3 border-b border-white/[0.08] pb-3">
                <span className="mt-2 size-1.5 shrink-0 bg-flag" />
                {l}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-4 px-5 pt-20 md:grid-cols-3">
        {(['cost', 'where', 'who'] as const).map(key => {
          const f = p.facts[key]
          return (
            <div key={key} className={`rounded-xl border p-6 ${key === 'cost' ? 'border-flag/50 bg-flag/[0.06]' : 'border-white/10'}`}>
              <p className={label}>{f.label}</p>
              <p className="mt-4 font-dot text-4xl font-black leading-none text-flag">{f.value}</p>
              <p className="mt-4 leading-relaxed text-dust">
                {rich(
                  f.body,
                  {
                    events: c => <Link href="/events" className={linkClass}>{c}</Link>,
                    clubs: c => <Link href="/clubs" className={linkClass}>{c}</Link>
                  },
                  { city }
                )}
              </p>
            </div>
          )
        })}
      </section>

      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-28 md:grid-cols-2">
        <div>
          <p className={label}>{p.people.label}</p>
          <h2 className={`mt-4 ${h2}`}>{p.people.title}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-dust">
            {rich(p.people.body, { team: c => <Link href="/team" className={linkClass}>{c}</Link> })}
          </p>
        </div>
        <div>
          <p className={label}>{p.safety.label}</p>
          <h2 className="mt-4 text-2xl font-semibold tracking-tight">{p.safety.title}</h2>
          <p className="mt-4 text-dust">{p.safety.rules}</p>
          <div className="mt-4">
            <RulesList />
          </div>
          <p className="mt-5 leading-relaxed text-dust">
            {rich(p.safety.conduct, { conduct: c => <Link href="/conduct" className={linkClass}>{c}</Link> })}
          </p>
          <p className="mt-3 leading-relaxed text-dust">
            {rich(p.safety.more, { safety: c => <Link href="/safety" className={linkClass}>{c}</Link> })}
          </p>
        </div>
      </section>

      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-28 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className={h2}>{p.faq.title}</h2>
          <div className="mt-8 border-t border-white/[0.08]">
            {Object.values(p.faq.items).map(({ q, a }) => (
              <details key={q} className="group border-b border-white/[0.08] py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                  {q}
                  <span className="font-pixel text-flag transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-dust">{fmt(a, { email: org.email })}</p>
              </details>
            ))}
          </div>
        </div>
        <aside className="h-fit rounded-xl border border-flag/50 bg-flag/[0.06] p-6">
          <h2 className="text-2xl font-semibold tracking-tight">{p.contact.title}</h2>
          <p className="mt-3 leading-relaxed text-chalk">{rich(p.contact.body, { a: mail }, { email: org.email })}</p>
        </aside>
      </section>
    </>
  )
}
