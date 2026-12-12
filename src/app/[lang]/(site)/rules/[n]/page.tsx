import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { PrintButton } from '@/components/print-button'
import { RulePosterArt } from '@/components/fox/rule-poster-art'
import { Num, text } from '@/components/ui'
import { getT } from '@/i18n/server'
import { fmt, rich } from '@/i18n/rich'
import { localRules, rules } from '@/lib/rules'

type Props = { params: Promise<{ n: string }> }

const SCENES = { 0: 'zero', 1: 'excellent', 2: 'doOcracy', 3: 'owing' } as const
// Rule zero keeps its original words in every language.
const ZERO = 'Pirêze hayat doxrî yaşanmaz'

export function generateStaticParams() {
  return [{ n: '0' }, ...rules.map(r => ({ n: String(r.number) }))]
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ n }, { t }] = await Promise.all([params, getT()])
  if (n === '0') return { title: fmt(t.rules.poster.metaTitle, { n: 0, title: ZERO }), description: t.rules.zero.meaning }
  const r = localRules(t).find(x => String(x.number) === n)
  return r ? { title: fmt(t.rules.poster.metaTitle, { n: r.number, title: r.title }), description: r.body } : {}
}

export default function RulePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Rule params={params} />
    </Suspense>
  )
}

async function Rule({ params }: Props) {
  const [{ n }, { t }] = await Promise.all([params, getT()])
  const zero = { number: 0 as const, title: ZERO, body: t.rules.zero.meaning, href: '/rules/0' }
  const all = [zero, ...localRules(t)]
  const r = all.find(x => String(x.number) === n)
  if (!r) notFound()
  const others = all.filter(x => x.number !== r.number)
  return (
    <div className="mx-auto max-w-7xl px-5 pt-12 print:p-0">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link href="/rules" dir="ltr" className={`${text.label} hover:text-white`}>
          guest@hhs:<span className="text-flag">~/rules/{r.number}</span>$ cd ..
        </Link>
        <PrintButton label={t.rules.poster.print} />
      </div>
      {/* 50 x 70 cm, the size the posters are printed at in the space. */}
      <article className="poster relative mx-auto mt-8 flex aspect-[5/7] w-full max-w-2xl flex-col overflow-hidden bg-basalt p-[7%] text-chalk [container-type:inline-size] print:mt-0 print:max-w-none">
        {/* The same dot grid the footer sky is drawn on. */}
        <div aria-hidden className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle,rgba(239,233,220,0.07)_0.18cqw,transparent_0.22cqw)] bg-[length:2.4cqw_2.4cqw]" />
        <div className="relative flex items-start justify-between">
          {/* eslint-disable-next-line @next/next/no-img-element -- a vector logo that must print at poster size */}
          <img src="/flag.svg" alt="Happy Hacking Space" className="w-[17cqw]" />
          <p className="font-pixel text-[2.2cqw] text-ash">{t.rules.poster.kicker} {r.number}/{all.length - 1}</p>
        </div>
        <p className="relative mt-[4cqw] font-dot text-[40cqw] font-black leading-[0.8] text-flag">{r.number}</p>
        <RulePosterArt n={r.number} label={t.client.fox.rules[SCENES[r.number]]} className="relative my-auto w-full" />
        <h1 lang={r.number === 0 ? 'ku' : undefined} className="relative text-[12cqw] font-semibold leading-[0.92] tracking-[-0.05em] text-white">{r.title}</h1>
        <p className="relative mt-[3cqw] max-w-[32ch] text-[3.3cqw] leading-snug text-dust">{r.body}</p>
        <div className="relative mt-[7cqw] flex items-end justify-between border-t-[0.25cqw] border-white/20 pt-[2.4cqw] font-pixel text-[2cqw] text-ash">
          <span>{rich(t.rules.poster.tagline, { br: () => <br /> })}</span>
          <span className="text-flag">happyhacking.space</span>
        </div>
      </article>
      <nav className="mx-auto mt-10 flex max-w-2xl justify-between gap-6 print:hidden">
        {others.map(o => (
          <Link key={o.number} href={`/rules/${o.number}`} className="group flex min-w-0 items-baseline">
            <Num className="text-3xl">{o.number}</Num>
            <span className="ms-3 group-hover:text-flag">{o.title}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
