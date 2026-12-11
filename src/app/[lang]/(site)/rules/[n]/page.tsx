import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { Glider } from '@/components/glider'
import { PrintButton } from '@/components/print-button'
import { RulePosterArt } from '@/components/fox/rule-poster-art'
import { Num, text } from '@/components/ui'
import { getT } from '@/i18n/server'
import { fmt, rich } from '@/i18n/rich'
import { localRules, rules } from '@/lib/rules'

type Props = { params: Promise<{ n: string }> }

const SCENES = { 1: 'excellent', 2: 'doOcracy', 3: 'owing' } as const

export function generateStaticParams() {
  return rules.map(r => ({ n: String(r.number) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const [{ n }, { t }] = await Promise.all([params, getT()])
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
  const all = localRules(t)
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
      <article className="poster relative mx-auto mt-8 flex aspect-[5/7] w-full max-w-2xl flex-col overflow-hidden bg-flag p-[7%] text-basalt [container-type:inline-size] print:mt-0 print:max-w-none">
        <div className="flex items-start justify-between">
          <div>
            <p className="font-pixel text-[2.2cqw]">{t.rules.poster.kicker}</p>
            <p className="font-dot text-[38cqw] font-black leading-[0.8]">{r.number}</p>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element -- a vector logo that must print at poster size */}
          <img src="/flag.svg" alt="Happy Hacking Space" className="w-[24cqw]" />
        </div>
        <RulePosterArt n={r.number} label={t.client.fox.rules[SCENES[r.number]]} className="my-auto w-full" />
        <h1 className=" text-[13cqw] font-semibold leading-[0.92] tracking-[-0.05em]">{r.title}</h1>
        <p className="mt-[3.5cqw] max-w-[30ch] text-[3.4cqw] leading-snug">{r.body}</p>
        <div className="mt-[8cqw] flex items-end justify-between border-t-[0.35cqw] border-basalt pt-[2.4cqw] font-pixel text-[2cqw]">
          <span>{rich(t.rules.poster.tagline, { br: () => <br /> })}</span>
          <span className="flex items-center gap-[1.8cqw]">
            happyhacking.space
            <Glider size={22} on="fill-basalt" className="size-[3.6cqw]" />
          </span>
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
