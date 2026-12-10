import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { linkClass, RulesList } from '@/components/care/rules-list'
import { PageHeader } from '@/components/page-header'
import { links } from '@/lib/links'
import { org } from '@/lib/organization'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.care.safety.meta
}

// Not in lib/links yet; the contact page links the same address.
const discord = 'https://discord.happyhacking.space'

const label = 'font-pixel text-[12px] text-flag'
const h2 = 'mt-4 text-[clamp(1.75rem,3vw,2.5rem)] font-semibold leading-none tracking-[-0.03em]'

function Section({ id, tag, title, children }: { id: string; tag: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="scroll-mt-24 border-t border-white/[0.08] pt-10">
      <p className={label}>{tag}</p>
      <h2 className={h2}>{title}</h2>
      <div className="mt-6">{children}</div>
    </section>
  )
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="grid gap-3 text-[17px]">
      {items.map(l => (
        <li key={l} className="flex gap-3 leading-relaxed">
          <span className="mt-2.5 size-1.5 shrink-0 bg-flag" />
          {l}
        </li>
      ))}
    </ul>
  )
}

export default async function SafetyPage() {
  const { t, city } = await getT()
  const s = t.care.safety
  const mail = (c: ReactNode) => <a href={`mailto:${org.email}`} className={linkClass}>{c}</a>
  return (
    <>
      <PageHeader path="/safety" title={s.title} lead={s.lead} />
      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-16 lg:grid-cols-[20rem_1fr]">
        <aside className="h-fit space-y-6 lg:sticky lg:top-24">
          <div className="rounded-xl border border-flag/50 bg-flag/[0.06] p-6">
            <p className={label}>{s.report.label}</p>
            <p className="mt-3 leading-relaxed text-chalk">{rich(s.report.body, { a: mail }, { email: org.email })}</p>
          </div>
          <div className="rounded-xl border border-white/10 p-6 text-sm">
            <p className={label}>{s.contacts.label}</p>
            <dl className="mt-4 space-y-4">
              <div>
                <dt className="text-ash">{s.contacts.email}</dt>
                <dd className="mt-1">
                  <a href={`mailto:${org.email}`} className="hover:text-flag">{org.email}</a>
                </dd>
              </div>
              <div>
                <dt className="text-ash">{s.contacts.event}</dt>
                <dd className="mt-1">{s.contacts.eventBody}</dd>
              </div>
              <div>
                <dt className="text-ash">{s.contacts.online}</dt>
                <dd className="mt-1">{s.contacts.onlineBody}</dd>
              </div>
            </dl>
          </div>
        </aside>

        <div className="min-w-0 max-w-3xl space-y-16">
          <Section id="principles" tag={s.principles.label} title={s.principles.title}>
            <p className="text-dust">{s.principles.rules}</p>
            <div className="mt-4">
              <RulesList />
            </div>
            <p className="mt-5 text-[17px] leading-relaxed text-dust">
              {rich(s.principles.conduct, { conduct: c => <Link href="/conduct" className={linkClass}>{c}</Link> })}
            </p>
          </Section>

          <Section id="events" tag={s.events.label} title={s.events.title}>
            <Points items={Object.values(s.events.items).map(l => fmt(l, { city }))} />
          </Section>

          <Section id="online" tag={s.online.label} title={s.online.title}>
            <p className="mb-6 text-[17px] leading-relaxed text-dust">
              {rich(s.online.body, {
                whatsapp: c => <a href={links.join} className={linkClass}>{c}</a>,
                discord: c => <a href={discord} className={linkClass}>{c}</a>
              })}
            </p>
            <Points items={Object.values(s.online.items)} />
          </Section>

          <Section id="photos" tag={s.photos.label} title={s.photos.title}>
            <p className="text-[17px] leading-relaxed text-dust">
              {rich(
                s.photos.body,
                { a: mail, privacy: c => <Link href="/privacy" className={linkClass}>{c}</Link> },
                { email: org.email }
              )}
            </p>
          </Section>

          <Section id="reports" tag={s.after.label} title={s.after.title}>
            <ol className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
              {Object.values(s.after.items).map((l, i) => (
                <li key={l} className="flex gap-4 bg-basalt p-5">
                  <span className="font-dot text-3xl font-black leading-none text-flag">{i + 1}</span>
                  <span className="text-[17px] leading-relaxed">{l}</span>
                </li>
              ))}
            </ol>
          </Section>

          <p className="border-t border-white/[0.08] pt-10 text-dust">
            {rich(s.software, { security: c => <Link href="/security" className={linkClass}>{c}</Link> })}
          </p>
        </div>
      </div>
    </>
  )
}
