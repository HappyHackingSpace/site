import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { PageHeader } from '@/components/page-header'
import { Label, Panel, Section, button, text } from '@/components/ui'
import { links } from '@/lib/links'
import { org, registry } from '@/lib/organization'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.people.support.meta
}

const ways = [
  ['teach', '/workshops'],
  ['code', '/projects'],
  ['host', `mailto:${org.email}`],
  ['hardware', `mailto:${org.email}`],
  ['sponsor', `mailto:${org.email}`],
  ['bring', links.join]
] as const

export default async function SupportPage() {
  const { t } = await getT()
  const c = t.people.support
  return (
    <>
      <PageHeader path="/support" title={c.title} lead={c.lead} />
      <Section>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {ways.map(([key, href]) => (
            <li key={key}>
              <Link href={href} className="group block h-full">
                <Panel className="h-full group-hover:border-white/30">
                  <h2 className={`${text.h3} group-hover:text-flag`}>{c.ways[key].title}</h2>
                  <p className={`mt-2 ${text.body}`}>{c.ways[key].body}</p>
                </Panel>
              </Link>
            </li>
          ))}
        </ul>
      </Section>
      <Section
        id="volunteer"
        title={c.roles.title}
        lead={c.roles.body}
        action={
          <Link href="/team" className={button.secondary}>
            {c.roles.team}
          </Link>
        }
      >
        <Panel className="max-w-2xl text-sm text-dust">
          <Label>{c.institutions.title}</Label>
          <p className="mt-3">
            {rich(
              c.institutions.body,
              { a: chunk => <a href={`mailto:${org.email}`} className={text.link}>{chunk}</a> },
              {
                identity: fmt(t.common.footer.identity, { publicName: org.publicName, legalName: org.legalName, registry }),
                email: org.email
              }
            )}
          </p>
          <p className="mt-3">
            {rich(t.give.supportLink, { a: chunk => <Link href="/philanthropy" className={text.link}>{chunk}</Link> })}
          </p>
        </Panel>
      </Section>
    </>
  )
}
