import { CuneiformClock } from '@/components/culture/cuneiform-clock'
import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { PegDrum } from '@/components/home/peg-drum'
import { LifeSandbox } from '@/components/life/life-sandbox'
import { PageHeader } from '@/components/page-header'
import { getT } from '@/i18n/server'
import { fmt, rich } from '@/i18n/rich'
import { localLineage } from '@/lib/culture'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.culture.metaTitle, description: t.culture.metaDescription }
}

const h2 = 'text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1] tracking-[-0.04em]'
const p = 'text-[17px] leading-relaxed text-dust'
const link = 'text-white underline decoration-flag underline-offset-4'
const em = (chunk: React.ReactNode) => <em>{chunk}</em>

function Chapter({ id, kicker, title, children, aside }: { id: string; kicker: string; title: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto grid grid-cols-1 max-w-7xl scroll-mt-24 gap-10 px-5 pt-28 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <p className="font-pixel text-[12px] text-flag">{kicker}</p>
        <h2 className={`mt-4 ${h2}`}>{title}</h2>
        <div className={`mt-6 space-y-4 ${p}`}>{children}</div>
      </div>
      {aside && <div>{aside}</div>}
    </section>
  )
}

export default async function CulturePage() {
  const { t, city } = await getT()
  const c = t.culture
  return (
    <>
      <PageHeader path="/culture" title={c.title} lead={c.lead} />

      <nav aria-label={c.chapters} className="relative mx-auto max-w-7xl overflow-x-auto px-5 pt-10">
        <ol className="flex gap-px rounded-xl border border-white/10 bg-white/10">
          {localLineage(t).map((l, i) => (
            <li key={l.when} className="min-w-44 flex-1 bg-basalt first:rounded-s-xl last:rounded-e-xl">
              <a href={`#${l.id}`} className="group block h-full p-4">
                <span className="font-dot text-2xl font-black text-flag">{l.when}</span>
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

      <Chapter id="hack" kicker={c.hack.kicker} title={c.hack.title}>
        <p>{c.hack.p1}</p>
        <p>{c.hack.p2}</p>
      </Chapter>

      <Chapter id="ethic" kicker={c.ethic.kicker} title={c.ethic.title}>
        <p>{c.ethic.p1}</p>
        <p>
          {rich(c.ethic.p2, {
            a: chunk => (
              <Link href="/rules" className={link}>
                {chunk}
              </Link>
            )
          })}
        </p>
      </Chapter>

      <Chapter id="spaces" kicker={c.spaces.kicker} title={c.spaces.title}>
        <p>{c.spaces.p1}</p>
        <p>
          {rich(
            c.spaces.p2,
            {
              a: chunk => (
                <Link href="/events" className={link}>
                  {chunk}
                </Link>
              )
            },
            { city }
          )}
        </p>
      </Chapter>
    </>
  )
}
