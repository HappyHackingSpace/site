import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { Suspense } from 'react'
import { PageHeader } from '@/components/page-header'
import { Bullets, Label, Num, Panel, Section, text } from '@/components/ui'
import { localLineage } from '@/lib/culture'
import { eventKinds, formatDate, getPast, type HHSEvent } from '@/lib/events'
import { links } from '@/lib/links'
import { org, registry } from '@/lib/organization'

export async function generateMetadata(): Promise<Metadata> {
  const { t, city } = await getT()
  return { title: t.about.meta.title, description: fmt(t.about.meta.description, { city }) }
}

export default async function AboutPage() {
  const { t, city } = await getT()
  const a = t.about
  const identity = fmt(t.common.footer.identity, { publicName: org.publicName, legalName: org.legalName, registry })
  return (
    <>
      <PageHeader path="/about" image={{ src: '/photos/hq-night.jpg', alt: '', focus: [0.5, 0.5] }} title={a.header.title} lead={fmt(a.header.lead, { city })} />

      <Section title={a.hacking.title} lead={a.hacking.body}>
        <Bullets items={Object.values(a.hacking.activities)} className="max-w-2xl" />
      </Section>

      <Section id="lineage" title={a.lineage.title} lead={a.lineage.hint} />
      {/* Bleeds past the Section's column so the line reads as running on off screen. */}
      <ol className="relative mt-10 flex snap-x overflow-x-auto border-y border-white/[0.08] [scrollbar-width:thin] md:px-[max(1.25rem,calc((100vw_-_80rem)/2_+_1.25rem))]">
        {localLineage(t).map(l => (
          <li key={l.when} className="w-72 shrink-0 snap-start border-e border-white/[0.08] bg-basalt md:w-80">
            <Link href={`/culture#${l.id}`} className="group block h-full p-6">
              <Num>{l.when}</Num>
              <p className="mt-4 leading-relaxed text-chalk group-hover:text-white">{l.what}</p>
            </Link>
          </li>
        ))}
        <Suspense fallback={null}>
          <Milestones />
        </Suspense>
      </ol>

      <Section title={a.faq.title}>
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="min-w-0">
            <div className="border-t border-white/[0.08]">
              {Object.values(a.faq.items).map(({ q, a: answer }) => (
                <details key={q} className="group border-b border-white/[0.08] py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between text-lg font-medium">
                    {q}
                    <span className="font-pixel text-flag transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className={`mt-3 max-w-2xl ${text.body}`}>{fmt(answer, { identity })}</p>
                </details>
              ))}
            </div>
            <p className="mt-6 text-dust">
              {rich(a.faq.more, {
                visit: c => <Link href="/visit" className={text.link}>{c}</Link>,
                join: c => <a href={links.join} className={text.link}>{c}</a>
              })}
            </p>
          </div>
          <aside id="legal" className="h-fit min-w-0 scroll-mt-24">
            <Panel className="text-sm">
              <h3 className={text.label}>{a.legal.title}</h3>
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
            </Panel>
          </aside>
        </div>
      </Section>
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
        <li key={`${e.slug}${i}`} className="w-72 shrink-0 snap-start border-e border-white/[0.08] bg-basalt md:w-80">
          <Link href={`/events/${e.slug}`} className="group block h-full p-6">
            <Num>{formatDate(e.start, { year: 'numeric' }, lang)}</Num>
            <p className="mt-4 leading-relaxed text-chalk group-hover:text-white">{what}</p>
            <Label className="mt-3">
              {formatDate(e.start, { day: 'numeric', month: 'short' }, lang)}, {e.title}
            </Label>
          </Link>
        </li>
      ))}
      <li className="w-72 shrink-0 snap-start border-e border-white/[0.08] bg-basalt md:w-80">
        <Link href="/visit" className="group block h-full p-6">
          <Num>{t.about.lineage.next}</Num>
          <p className="mt-4 leading-relaxed text-chalk group-hover:text-white">{t.about.lineage.continues}</p>
        </Link>
      </li>
    </>
  )
}
