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
import { currentTime, formatDate, getPast, getUpcoming, TIME_ZONE } from '@/lib/events'
import { mergedSince } from '@/lib/github'
import { links } from '@/lib/links'
import { rules } from '@/lib/rules'
import { rules as enRules } from '@/i18n/dict/en/rules'
import { Bbs } from '@/components/culture/bbs'
import { NowLive } from '@/components/culture/now-live'
import { PaperTape } from '@/components/culture/paper-tape'
import { Wiki2007 } from '@/components/culture/wiki-2007'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.culture.metaTitle, description: t.culture.metaDescription }
}

// Teleprinters and 1984 terminals only had plain capitals: drop accents and dotless i.
const plain = (s: string) =>
  s
    .replace(/ı/g, 'i')
    .normalize('NFD')
    .replace(/[^\x20-\x7e]/g, '')
    .replace(/\s+/g, ' ')
    .trim()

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
  // A day-granular start keeps the merge count cacheable.
  const weekAgo = new Date((await currentTime()) - 7 * 864e5).toISOString().slice(0, 10)
  const [upcoming, merged] = await Promise.all([getUpcoming(), mergedSince(weekAgo).catch(() => [])])
  const e = c.eras
  const when = (d: Date) => formatDate(d, { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TIME_ZONE }, 'de').replace(',', '')
  const next = upcoming[0]
  const tape = `HAPPY HACKING SPACE ${plain(city)}. ${next ? `NEXT: ${plain(next.title).slice(0, 40)} ${when(next.start)}. ` : ''}ALL WELCOME.`
  const weekly = upcoming.find(x => /weekly/i.test(x.title))
  const weeklyWhen = weekly ? formatDate(weekly.start, { weekday: 'long', hour: '2-digit', minute: '2-digit', hour12: false, timeZone: TIME_ZONE }, 'en') : 'every week'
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

      <Chapter id="hack" kicker={c.hack.kicker} title={c.hack.title} aside={<PaperTape message={tape} hidden="T4P3 N3V3R L13S" labels={e.tape} />}>
        <p>{c.hack.p1}</p>
        <p>{c.hack.p2}</p>
      </Chapter>

      <Chapter id="ethic" kicker={c.ethic.kicker} title={c.ethic.title}
        aside={
          <Bbs
            labels={e.bbs}
            data={{
              city: plain(city),
              count: past.length,
              year,
              join: links.join.replace(/^https?:\/\//, ''),
              events: upcoming.slice(0, 4).map(x => ({ date: when(x.start).slice(0, 10), title: plain(x.title) })),
              // The BBS is a 1984 English-only machine, so its rules stay in English in every language.
              rules: [{ n: 0, title: plain(enRules.zero.title) }, ...rules.map(r => ({ n: r.number, title: plain(r.title) }))]
            }}
          />
        }>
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

      <Chapter id="spaces" kicker={c.spaces.kicker} title={c.spaces.title} aside={<Wiki2007 labels={e.wiki} info={{ year, city, count: past.length, weekly: weeklyWhen, site: 'happyhacking.space', github: 'github.com/happyhackingspace' }} />}>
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

      <Chapter id="hhs" kicker={year} title={c.hhs.title} aside={<NowLive merges={merged.length} labels={e.now} />}>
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
