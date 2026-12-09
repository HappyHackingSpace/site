import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Suspense } from 'react'
import { Glider } from '@/components/glider'
import { PrintButton } from '@/components/print-button'
import { rules } from '@/lib/rules'

type Props = { params: Promise<{ n: string }> }

export function generateStaticParams() {
  return rules.map(r => ({ n: String(r.number) }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { n } = await params
  const r = rules.find(x => String(x.number) === n)
  return r ? { title: `Rule #${r.number}: ${r.title}`, description: r.body } : {}
}

export default function RulePage({ params }: Props) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <Rule params={params} />
    </Suspense>
  )
}

async function Rule({ params }: Props) {
  const { n } = await params
  const r = rules.find(x => String(x.number) === n)
  if (!r) notFound()
  const others = rules.filter(x => x.number !== r.number)
  return (
    <div className="mx-auto max-w-7xl px-5 pt-12 print:p-0">
      <div className="flex flex-wrap items-center justify-between gap-4 print:hidden">
        <Link href="/rules" className="font-pixel text-[12px] text-[#7d7a74] hover:text-white">
          guest@hhs:<span className="text-flag">~/rules/{r.number}</span>$ cd ..
        </Link>
        <PrintButton />
      </div>
      {/* 50 x 70 cm, the size the posters are printed at in the space. */}
      <article className="poster relative mx-auto mt-8 flex aspect-[5/7] w-full max-w-2xl flex-col overflow-hidden bg-flag p-[7%] text-[#0a0a0b] print:mt-0 print:max-w-none">
        <p className="font-pixel text-[clamp(0.6rem,1.6vw,0.9rem)]">Happy Hacking Space, rule</p>
        <p className="font-dot text-[clamp(9rem,42vw,24rem)] font-black leading-[0.8]">{r.number}</p>
        <h1 className="mt-auto text-[clamp(2.4rem,9vw,5.5rem)] font-semibold leading-[0.92] tracking-[-0.05em]">{r.title}</h1>
        <p className="mt-6 max-w-[30ch] text-[clamp(1rem,2.4vw,1.35rem)] leading-snug">{r.body}</p>
        <div className="mt-[8%] flex items-end justify-between border-t-2 border-[#0a0a0b] pt-4 font-pixel text-[clamp(0.6rem,1.5vw,0.85rem)]">
          <span>
            A community space for
            <br />
            hackers, crafters, explorers
          </span>
          <span className="flex items-center gap-3">
            happyhacking.space
            <Glider size={22} on="fill-[#0a0a0b]" />
          </span>
        </div>
      </article>
      <nav className="mx-auto mt-10 flex max-w-2xl justify-between gap-6 print:hidden">
        {others.map(o => (
          <Link key={o.number} href={`/rules/${o.number}`} className="group">
            <span className="font-dot text-3xl font-black text-flag">{o.number}</span>
            <span className="ml-3 group-hover:text-flag">{o.title}</span>
          </Link>
        ))}
      </nav>
    </div>
  )
}
