import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { Suspense } from 'react'
import { PageHeader } from '@/components/page-header'
import { localLineage } from '@/lib/culture'
import { eventKinds, formatDate, getPast, type HHSEvent } from '@/lib/events'
import { links } from '@/lib/links'
import { org, registry } from '@/lib/organization'

export async function generateMetadata(): Promise<Metadata> {
  const { t, city } = await getT()
  return { title: t.about.meta.title, description: fmt(t.about.meta.description, { city }) }
}

const linkClass = 'text-white underline decoration-flag underline-offset-4'

export default async function AboutPage() {
  const { t, city } = await getT()
  const a = t.about
  const identity = fmt(t.common.footer.identity, { publicName: org.publicName, legalName: org.legalName, registry })
  return (
    <>
      <PageHeader path="/about" title={a.header.title} lead={fmt(a.header.lead, { city })} />

      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-20 md:grid-cols-2">
        <div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">{a.hacking.title}</h2>
          <p className="mt-5 text-[17px] leading-relaxed text-dust">
            {a.hacking.body}
          </p>
        </div>
        <ul className="grid content-start gap-3 text-[17px]">
          {Object.values(a.hacking.activities).map(l => (
            <li key={l} className="flex gap-3 border-b border-white/[0.08] pb-3">
              <span className="mt-2 size-1.5 shrink-0 bg-flag" />
              {l}
            </li>
          ))}
        </ul>
      </section>

      <section className="pt-28">
        <div className="mx-auto max-w-7xl px-5">
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">{a.lineage.title}</h2>
          <p className="mt-3 max-w-xl text-dust">{a.lineage.hint}</p>
        </div>
        <ol className="relative mt-10 flex snap-x gap-px overflow-x-auto border-y border-white/[0.08] bg-white/[0.08] [scrollbar-width:thin] md:px-[max(1.25rem,calc((100vw_-_80rem)/2_+_1.25rem))]">
          {localLineage(t).map(l => (
            <li key={l.when} className="w-72 shrink-0 snap-start bg-basalt md:w-80">
              <Link href={`/culture#${l.id}`} className="group block h-full p-6">
                <span className="font-dot text-5xl font-black text-flag">{l.when}</span>
                <p className="mt-4 leading-relaxed text-chalk group-hover:text-white">{l.what}</p>
              </Link>
            </li>
          ))}
          <Suspense fallback={null}>
            <Milestones />
          </Suspense>
        </ol>
      </section>

      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-28 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">{a.faq.title}</h2>
          <div className="mt-8 border-t border-white/[0.08]">
            {Object.values(a.faq.items).map(({ q, a: answer }) => (
              <details key={q} className="group border-b border-white/[0.08] py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                  {q}
                  <span className="font-pixel text-flag transition-transform group-open:rotate-45">+</span>
                </summary>
                <p className="mt-3 max-w-2xl leading-relaxed text-dust">{fmt(answer, { identity })}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-dust">
            {rich(a.faq.more, {
              visit: c => <Link href="/visit" className={linkClass}>{c}</Link>,
              join: c => <a href={links.join} className={linkClass}>{c}</a>
            })}
          </p>
        </div>
        <aside id="legal" className="h-fit scroll-mt-24 rounded-xl border border-white/10 p-6 text-sm">
          <h2 className="font-pixel text-[12px] text-flag">{a.legal.title}</h2>
          <p className="mt-3 text-dust">{identity}</p>
          <dl className="mt-5 space-y-4">
            <div>
              <dt className="text-ash">{a.legal.legalName}</dt>
              <dd className="mt-1">{org.legalName}</dd>
            </div>
            <div>
              <dt className="text-ash">{a.legal.registry}</dt>
              <dd className="mt-1 font-pixel">{registry}</dd>
            </div>
            <div>
              <dt className="text-ash">{a.legal.address}</dt>
              <dd className="mt-1">
                {org.address.lines.map(l => (
                  <span key={l} className="block">{l}</span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-ash">{a.legal.email}</dt>
              <dd className="mt-1">
                <a href={`mailto:${org.email}`} className="hover:text-flag">{org.email}</a>
              </dd>
            </div>
          </dl>
        </aside>
      </section>
    </>
  )
}

// Our own part of the line, read from the event archive rather than written by hand.
async function Milestones() {
  const [{ t, lang }, events] = await Promise.all([getT(), getPast()])
  const m = t.about.lineage.milestones
  const past = [...events].reverse()
  const first = (re: RegExp) => past.find(e => re.test(e.title))
  const picks: [HHSEvent | undefined, string][] = [
    [past[0], m.first],
    [first(eventKinds.workshops), m.workshop],
    [first(eventKinds.amas), m.ama],
    [first(eventKinds.hackathons), m.hackathon],
    ...[100, 200, 300].map((n): [HHSEvent | undefined, string] => [past[n - 1], fmt(m.nth, { n })])
  ]
  const items = picks
    .filter((p): p is [HHSEvent, string] => Boolean(p[0]))
    .sort((a, b) => a[0].start.getTime() - b[0].start.getTime())
  return (
    <>
      {items.map(([e, what], i) => (
        <li key={`${e.slug}${i}`} className={`w-72 shrink-0 snap-start md:w-80 ${i === 0 ? 'bg-flag text-basalt' : 'bg-basalt'}`}>
          <Link href={`/events/${e.slug}`} className="group block h-full p-6">
            <span className={`font-dot text-5xl font-black ${i === 0 ? '' : 'text-flag'}`}>{formatDate(e.start, { year: 'numeric' }, lang)}</span>
            <p className={`mt-4 leading-relaxed ${i === 0 ? '' : 'text-chalk group-hover:text-white'}`}>{what}</p>
            <p className={`mt-3 font-pixel text-[11px] ${i === 0 ? 'text-basalt/70' : 'text-ash'}`}>
              {formatDate(e.start, { day: 'numeric', month: 'short' }, lang)}, {e.title}
            </p>
          </Link>
        </li>
      ))}
      <li className="w-72 shrink-0 snap-start bg-basalt md:w-80">
        <Link href="/visit" className="group block h-full p-6">
          <span className="font-dot text-5xl font-black text-flag">{t.about.lineage.next}</span>
          <p className="mt-4 leading-relaxed text-chalk group-hover:text-white">{t.about.lineage.continues}</p>
        </Link>
      </li>
    </>
  )
}
