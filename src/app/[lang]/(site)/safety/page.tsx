import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { RulesList } from '@/components/care/rules-list'
import { DocLayout } from '@/components/legal-page'
import { PageHeader } from '@/components/page-header'
import { Bullets, Label, Num, Panel, text } from '@/components/ui'
import { links } from '@/lib/links'
import { org } from '@/lib/organization'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.care.safety.meta
}

function Part({ id, label, title, children }: { id: string; label: string; title: string; children: ReactNode }) {
  return (
    <section id={id} className="mt-16 scroll-mt-24 first-of-type:mt-0">
      <Label>{label}</Label>
      <h2 className={`mt-2 ${text.h3}`}>{title}</h2>
      <div className="mt-5">{children}</div>
    </section>
  )
}

export default async function SafetyPage() {
  const { t, city } = await getT()
  const s = t.care.safety
  const mail = (c: ReactNode) => <a href={`mailto:${org.email}`} className={text.link}>{c}</a>
  return (
    <>
      <PageHeader path="/safety" title={s.title} lead={s.lead} />
      <DocLayout
        aside={
          <>
            <Panel>
              <Label>{s.report.label}</Label>
              <p className={`mt-3 ${text.body}`}>{rich(s.report.body, { a: mail }, { email: org.email })}</p>
            </Panel>
            <Panel className="text-sm">
              <Label>{s.contacts.label}</Label>
              <dl className="mt-4 space-y-4">
                <div>
                  <dt className="text-ash">{s.contacts.email}</dt>
                  <dd className="mt-1 break-words">
                    <a href={`mailto:${org.email}`} className={text.link}>{org.email}</a>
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
            </Panel>
          </>
        }
      >
        <Part id="principles" label={s.principles.label} title={s.principles.title}>
          <p className={text.body}>{s.principles.rules}</p>
          <div className="mt-4">
            <RulesList />
          </div>
          <p className={`mt-5 ${text.body}`}>
            {rich(s.principles.conduct, { conduct: c => <Link href="/conduct" className={text.link}>{c}</Link> })}
          </p>
        </Part>

        <Part id="events" label={s.events.label} title={s.events.title}>
          <Bullets items={Object.values(s.events.items).map(l => fmt(l, { city }))} />
        </Part>

        <Part id="online" label={s.online.label} title={s.online.title}>
          <p className={`mb-6 ${text.body}`}>
            {rich(s.online.body, {
              whatsapp: c => <a href={links.join} className={text.link}>{c}</a>,
              discord: c => <a href={links.discord} className={text.link}>{c}</a>
            })}
          </p>
          <Bullets items={Object.values(s.online.items)} />
        </Part>

        <Part id="photos" label={s.photos.label} title={s.photos.title}>
          <p className={text.body}>
            {rich(s.photos.body, { a: mail, privacy: c => <Link href="/privacy" className={text.link}>{c}</Link> }, { email: org.email })}
          </p>
        </Part>

        <Part id="reports" label={s.after.label} title={s.after.title}>
          <ol className="grid gap-3">
            {Object.values(s.after.items).map((l, i) => (
              <Panel key={l} as="li" className="flex gap-4">
                <Num className="text-3xl">{i + 1}</Num>
                <span className="min-w-0 leading-relaxed">{l}</span>
              </Panel>
            ))}
          </ol>
        </Part>

        <p className={`mt-16 ${text.body}`}>
          {rich(s.software, { security: c => <Link href="/security" className={text.link}>{c}</Link> })}
        </p>
      </DocLayout>
    </>
  )
}
