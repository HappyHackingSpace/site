import { Suspense } from 'react'
import { getT } from '@/i18n/server'
import { intlOf } from '@/i18n/locales'
import { fmt } from '@/i18n/rich'
import { Num, Section, text } from '@/components/ui'
import { getLedger } from '@/lib/ledger'
import { org } from '@/lib/organization'
import { categoryLabel } from './categories'
import { LedgerTable } from './ledger'

async function Ledger() {
  const [{ t, lang }, entries] = await Promise.all([getT(), getLedger()])
  if (!entries?.length) return null
  const l = t.give.ledger
  const locale = intlOf(lang)
  const done = entries.filter(e => e.done)
  const needed = entries.filter(e => !e.done)
  const sum = (k: 'given' | 'spent') => done.filter(e => e.kind === k).reduce((n, e) => n + (e.amount ?? 0), 0)
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'TRY', currencyDisplay: 'narrowSymbol', notation: 'compact', maximumFractionDigits: 1 })
  const stats = [
    { key: 'given', value: money.format(sum('given')) },
    { key: 'spent', value: money.format(sum('spent')) },
    { key: 'items', value: done.filter(e => e.inventory).reduce((n, e) => n + e.count, 0).toLocaleString(locale) },
    { key: 'people', value: new Set(done.map(e => e.who).filter(Boolean)).size.toLocaleString(locale) }
  ] as const
  return (
    <Section title={l.title} lead={l.lead}>
      <dl className="grid grid-cols-2 gap-x-6 gap-y-10 border-y border-white/[0.08] py-10 lg:grid-cols-4">
        {stats.map(s => (
          <div key={s.key}>
            <dd><Num className="text-[clamp(2.2rem,3.6vw,3.2rem)]">{s.value}</Num></dd>
            <dt className={`mt-3 ${text.body}`}>{l.stats[s.key]}</dt>
          </div>
        ))}
      </dl>

      {needed.length > 0 && (
        <div className="mt-16">
          <h3 className={text.h3}>{l.needed.title}</h3>
          <p className={`mt-2 max-w-2xl ${text.body}`}>{l.needed.lead}</p>
          <ul className="mt-6 grid grid-cols-1 border-t border-white/[0.08] md:grid-cols-2 md:gap-x-10">
            {needed.map(e => (
              <li key={e.id} className="flex items-baseline justify-between gap-4 border-b border-white/[0.08] py-3">
                <span className="min-w-0">
                  <span className="block text-white">
                    {e.item}
                    {e.count > 1 && <span className="ml-2 font-pixel text-[12px] text-flag">×{e.count}</span>}
                  </span>
                  <span className="font-pixel text-[12px] text-ash">{categoryLabel(l, e.category)}</span>
                </span>
                <a
                  href={`mailto:${org.email}?subject=${encodeURIComponent(fmt(l.needed.subject, { item: e.item }))}`}
                  className="shrink-0 text-sm text-flag hover:underline"
                >
                  {l.needed.offer}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-16">
        <LedgerTable entries={done} labels={l} locale={locale} />
      </div>
    </Section>
  )
}

export function LedgerSection() {
  return (
    <Suspense fallback={null}>
      <Ledger />
    </Suspense>
  )
}
