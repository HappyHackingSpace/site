import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { PageHeader } from '@/components/page-header'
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
      <section className="mx-auto max-w-7xl px-5 pt-16">
        <ul className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {ways.map(([key, href]) => (
            <li key={key} className="bg-basalt">
              <a href={href} className="group block h-full p-6">
                <h2 className="text-xl font-semibold tracking-tight group-hover:text-flag">{c.ways[key].title}</h2>
                <p className="mt-2 text-dust">{c.ways[key].body}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section id="volunteer" className="mx-auto grid grid-cols-1 max-w-7xl scroll-mt-24 gap-10 px-5 pt-24 md:grid-cols-2">
        <div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">{c.roles.title}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-dust">{c.roles.body}</p>
          <Link href="/team" className="mt-5 inline-block text-white underline decoration-flag underline-offset-4">{c.roles.team}</Link>
        </div>
        <div className="rounded-xl border border-white/10 p-6 text-sm text-dust">
          <p className="font-pixel text-[12px] text-flag">{c.institutions.title}</p>
          <p className="mt-3">
            {rich(
              c.institutions.body,
              { a: chunk => <a href={`mailto:${org.email}`} className="text-white hover:text-flag">{chunk}</a> },
              {
                identity: fmt(t.common.footer.identity, { publicName: org.publicName, legalName: org.legalName, registry }),
                email: org.email
              }
            )}
          </p>
          <p className="mt-3">
            {rich(t.give.supportLink, { a: chunk => <Link href="/philanthropy" className="text-white hover:text-flag">{chunk}</Link> })}
          </p>
        </div>
      </section>
    </>
  )
}
