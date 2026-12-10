import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { PageHeader } from '@/components/page-header'
import { getT } from '@/i18n/server'
import { fmt } from '@/i18n/rich'
import { localRules } from '@/lib/rules'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return { title: t.rules.index.metaTitle, description: t.rules.index.metaDescription }
}

// Who wrote each line of the ethic; names stay as they are in every language.
const ethic = [
  ['access', 'Steven Levy, 1984'],
  ['information', 'Steven Levy, 1984'],
  ['authority', 'Steven Levy, 1984'],
  ['judged', 'Steven Levy, 1984'],
  ['art', 'Steven Levy, 1984'],
  ['better', 'Steven Levy, 1984'],
  ['litter', 'Chaos Computer Club'],
  ['publicData', 'Chaos Computer Club']
] as const

export default async function RulesPage() {
  const { t } = await getT()
  const r = t.rules.index
  return (
    <>
      <PageHeader
        path="/rules"
        title={r.title}
        lead={r.lead}
      />
      <ol>
        {localRules(t).map((rule, i) => (
          <li
            key={rule.number}
            className={`border-b border-white/[0.08] ${i === 1 ? 'bg-flag text-basalt' : ''}`}
          >
            <div className="mx-auto grid grid-cols-1 max-w-7xl items-end gap-8 px-5 py-20 md:grid-cols-[auto_1fr] md:gap-16 md:py-28">
              <span aria-hidden className={`font-dot text-[clamp(9rem,22vw,18rem)] font-black leading-[0.75] ${i === 1 ? '' : 'text-flag'}`}>
                {rule.number}
              </span>
              <div className="pb-2">
                <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
                  <span className="sr-only">{fmt(r.ruleLabel, { n: rule.number })}</span>
                  {rule.title}
                </h2>
                <p className={`mt-6 max-w-xl text-xl leading-relaxed ${i === 1 ? 'text-black/75' : 'text-dust'}`}>{rule.body}</p>
                <Link href={rule.href} className={`mt-8 inline-block font-pixel text-[12px] underline underline-offset-4 ${i === 1 ? 'decoration-black/30 hover:decoration-black' : 'text-ash decoration-white/20 hover:text-white'}`}>
                  {r.poster}
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <section className="mx-auto max-w-7xl px-5 pt-28">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">{r.originTitle}</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-dust">
              {r.origin}
            </p>
            <Link href="/culture#ethic" className="mt-5 inline-block font-pixel text-[12px] text-ash underline decoration-white/20 underline-offset-4 hover:text-white">
              {r.originLink}
            </Link>
          </div>
          <ol className="border-t border-white/[0.08]">
            {ethic.map(([key, who], i) => (
              <li key={key} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-white/[0.08] py-4">
                <span className="font-pixel text-[12px] text-flag">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="text-lg leading-snug">{t.rules.ethic[key]}</span>
                  <span className="block font-pixel text-[11px] text-ash">{who}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
