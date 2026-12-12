import { CuneiformClock } from '@/components/culture/cuneiform-clock'
import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { PegDrum } from '@/components/home/peg-drum'
import { LifeSandbox } from '@/components/life/life-sandbox'
import { PageHeader } from '@/components/page-header'
import { Label, Num, Section, text } from '@/components/ui'
import { getT } from '@/i18n/server'
import { fmt, rich } from '@/i18n/rich'
import { localLineage } from '@/lib/culture'
import { eventKinds, formatDate, getPast } from '@/lib/events'
import { EventStrip, type StripEvent } from '@/components/culture/event-strip'
import { Patterns } from '@/components/culture/patterns'
import { RelayBoard } from '@/components/culture/relay-board'
import { Teletype } from '@/components/culture/teletype'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.culture.metaTitle, description: t.culture.metaDescription }
}

const em = (chunk: React.ReactNode) => <em>{chunk}</em>

function Chapter({ id, kicker, title, children, aside }: { id: string; kicker: string; title: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <Section id={id} title={title} kicker={kicker}>
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.85fr_1.15fr]">
        <div className={`min-w-0 space-y-4 ${text.body}`}>{children}</div>
        {aside && <div className="min-w-0">{aside}</div>}
      </div>
    </Section>
  )
}

export default async function CulturePage() {
  const [{ t, city, lang }, past] = await Promise.all([getT(), getPast()])
  const c = t.culture
  // Our own chapter closes the line; its year comes from the event archive.
  const year = String(Math.min(...past.map(e => e.start.getFullYear())))
  const v = c.visuals
  const kindOf = (title: string): StripEvent['kind'] =>
    eventKinds.hackathons.test(title) ? 'hackathons' : eventKinds.workshops.test(title) ? 'workshops' : eventKinds.amas.test(title) ? 'amas' : /weekly/i.test(title) ? 'weekly' : 'events'
  const strip: StripEvent[] = [...past]
    .sort((x, y) => x.start.getTime() - y.start.getTime())
    .map(e => ({ slug: e.slug, title: e.title, year: e.start.getFullYear(), date: formatDate(e.start, { day: 'numeric', month: 'short', year: 'numeric' }, lang), kind: kindOf(e.title) }))
  // Each pattern points at the page where HHS keeps it, in the same order as the dictionary.
  const patternHref = ['/events/hhs-weekly', '/rules/1', '/rules/2', '/visit', '/workshops', '/about#legal']
  const lineage = [...localLineage(t), { when: year, id: 'hhs', what: t.about.lineage.milestones.first }]
  return (
    <>
      <PageHeader path="/culture" title={c.title} lead={c.lead} />

      <nav aria-label={c.chapters} className="relative mx-auto max-w-7xl overflow-x-auto px-5 pt-10">
        <ol className="flex gap-px rounded-xl border border-white/10 bg-white/10">
          {lineage.map((l, i) => (
            <li key={l.when} className="min-w-44 flex-1 bg-basalt first:rounded-s-xl last:rounded-e-xl">
              <a href={`#${l.id}`} className="group block h-full p-4">
                <Num className="text-2xl">{l.when}</Num>
                <span className="mt-2 block text-sm leading-snug text-dust group-hover:text-white">{l.what}</span>
                <span className="sr-only">{fmt(c.chapter, { n: i + 1 })}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <Chapter id="emblem" kicker={c.emblem.kicker} title={c.emblem.title} aside={<LifeSandbox />}>
        <p>{rich(c.emblem.p1, { em })}</p>
        <p>{c.emblem.p2}</p>
        <p>{c.emblem.p3}</p>
        <p className="text-mortar">{c.emblem.p4}</p>
      </Chapter>

      <Chapter id="jazari" kicker={c.jazari.kicker} title={c.jazari.title} aside={<PegDrum />}>
        <p>{rich(c.jazari.p1, { em })}</p>
        <p>{c.jazari.p2}</p>
      </Chapter>

      <Chapter id="procedure" kicker={c.procedure.kicker} title={c.procedure.title} aside={<CuneiformClock />}>
        <p>{c.procedure.p1}</p>
        <p>{c.procedure.p2}</p>
      </Chapter>

      <Chapter id="hack" kicker={c.hack.kicker} title={c.hack.title} aside={<RelayBoard labels={v.relay} />}>
        <p>{c.hack.p1}</p>
        <p>{c.hack.p2}</p>
      </Chapter>

      <Chapter id="ethic" kicker={c.ethic.kicker} title={c.ethic.title} aside={<Teletype lines={Object.values(t.rules.ethic)} labels={v.teletype} />}>
        <p>{c.ethic.p1}</p>
        <p>
          {rich(c.ethic.p2, {
            a: chunk => (
              <Link href="/rules" className={text.link}>
                {chunk}
              </Link>
            )
          })}
        </p>
      </Chapter>

      <Chapter id="spaces" kicker={c.spaces.kicker} title={c.spaces.title} aside={<Patterns items={v.patterns.items.map((p, i) => ({ ...p, href: patternHref[i] }))} caption={v.patterns.caption} />}>
        <p>{c.spaces.p1}</p>
        <p>
          {rich(
            c.spaces.p2,
            {
              a: chunk => (
                <Link href="/events" className={text.link}>
                  {chunk}
                </Link>
              )
            },
            { city }
          )}
        </p>
      </Chapter>

      <Chapter id="hhs" kicker={year} title={c.hhs.title} aside={<EventStrip events={strip} labels={{ caption: v.strip.caption, weekly: v.strip.weekly, events: t.home.kinds.events.label, workshops: t.home.kinds.workshops.label, amas: t.home.kinds.amas.label, hackathons: t.home.kinds.hackathons.label }} />}>
        <p>{fmt(c.hhs.p1, { city, year, count: past.length })}</p>
        <p>
          {rich(c.hhs.p2, {
            a: chunk => (
              <Link href="/about#lineage" className={text.link}>
                {chunk}
              </Link>
            )
          })}
        </p>
      </Chapter>
    </>
  )
}
