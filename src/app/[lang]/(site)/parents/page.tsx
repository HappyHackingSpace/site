import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { RulesList } from '@/components/care/rules-list'
import { PageHeader } from '@/components/page-header'
import { Bullets, Label, Panel, Section, text } from '@/components/ui'
import { org, registry } from '@/lib/organization'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.care.parents.meta
}

export default async function ParentsPage() {
  const { t, city } = await getT()
  const p = t.care.parents
  const identity = fmt(t.common.footer.identity, { publicName: org.publicName, legalName: org.legalName, registry })
  const mail = (c: ReactNode) => <a href={`mailto:${org.email}`} className={text.link}>{c}</a>
  return (
    <>
      <PageHeader path="/parents" title={p.title} lead={p.lead} />

      <Section title={p.what.title} action={<Label>{p.what.label}</Label>}>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <div className="min-w-0">
            <p className={text.lead}>{fmt(p.what.body, { city, identity })}</p>
            <Panel className="mt-6">
              <p className="leading-relaxed text-chalk">{p.what.hacking}</p>
            </Panel>
          </div>
          <div className="min-w-0">
            <Label>{p.do.label}</Label>
            <h3 className={`mt-2 ${text.h3}`}>{p.do.title}</h3>
            <Bullets className="mt-6" items={Object.values(p.do.items)} />
          </div>
        </div>
      </Section>

      <Section>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {(['cost', 'where', 'who'] as const).map(key => {
            const f = p.facts[key]
            return (
              <Panel key={key}>
                <Label>{f.label}</Label>
                <h3 className={`mt-3 ${text.h3}`}>{f.value}</h3>
                <p className={`mt-3 ${text.body}`}>
                  {rich(
                    f.body,
                    {
                      events: c => <Link href="/events" className={text.link}>{c}</Link>,
                      clubs: c => <Link href="/clubs" className={text.link}>{c}</Link>
                    },
                    { city }
                  )}
                </p>
              </Panel>
            )
          })}
        </div>
      </Section>

      <Section title={p.people.title} action={<Label>{p.people.label}</Label>}>
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2">
          <p className={`min-w-0 ${text.lead}`}>{rich(p.people.body, { team: c => <Link href="/team" className={text.link}>{c}</Link> })}</p>
          <div className="min-w-0">
            <Label>{p.safety.label}</Label>
            <h3 className={`mt-2 ${text.h3}`}>{p.safety.title}</h3>
            <p className={`mt-4 ${text.body}`}>{p.safety.rules}</p>
            <div className="mt-4">
              <RulesList />
            </div>
            <p className={`mt-5 ${text.body}`}>
              {rich(p.safety.conduct, { conduct: c => <Link href="/conduct" className={text.link}>{c}</Link> })}
            </p>
            <p className={`mt-3 ${text.body}`}>
              {rich(p.safety.more, { safety: c => <Link href="/safety" className={text.link}>{c}</Link> })}
            </p>
          </div>
        </div>
      </Section>

      <Section title={p.faq.title}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="min-w-0 border-t border-white/[0.08]">
            {Object.values(p.faq.items).map(({ q, a }) => (
              <details key={q} className="group border-b border-white/[0.08] py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-medium">
                  {q}
                  <span aria-hidden className="font-pixel text-flag transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className={`mt-3 max-w-2xl ${text.body}`}>{fmt(a, { email: org.email })}</p>
              </details>
            ))}
          </div>
          <Panel as="aside" className="h-fit">
            <h3 className={text.h3}>{p.contact.title}</h3>
            <p className={`mt-3 ${text.body}`}>{rich(p.contact.body, { a: mail }, { email: org.email })}</p>
          </Panel>
        </div>
      </Section>
    </>
  )
}
