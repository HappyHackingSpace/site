import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { rules } from '@/lib/rules'

export const metadata: Metadata = {
  title: 'Rules',
  description: 'The three rules of Happy Hacking Space.'
}

export default function RulesPage() {
  return (
    <>
      <PageHeader
        title="Three rules"
        lead="We keep the rulebook short on purpose. If you remember these, you know how things work here."
      />
      <ol className="mx-auto max-w-6xl px-5">
        {rules.map(r => (
          <li key={r.number} className="grid gap-6 border-b border-seam py-16 md:grid-cols-[14rem_1fr]">
            <span aria-hidden className="font-pixel text-[9rem] leading-[0.8] text-flag">{r.number}</span>
            <div>
              <h2 className="text-[clamp(2rem,4.5vw,3.5rem)] font-semibold leading-none tracking-[-0.035em]">
                <span className="sr-only">Rule {r.number}: </span>
                {r.title}
              </h2>
              <p className="mt-5 max-w-xl text-lg text-dust">{r.body}</p>
              <a href={r.href} className="mt-6 inline-block text-sm text-dust hover:text-mortar">
                Print the poster
              </a>
            </div>
          </li>
        ))}
      </ol>
    </>
  )
}
