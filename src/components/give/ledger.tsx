'use client'

import { useState } from 'react'
import type { Dict } from '@/i18n/dict/en'
import { fmt } from '@/i18n/rich'
import type { LedgerEntry } from '@/lib/ledger'
import { categoryLabel } from './categories'

type Labels = Dict['give']['ledger']
const FIRST = 15

export function LedgerTable({ entries, labels, locale }: { entries: LedgerEntry[]; labels: Labels; locale: string[] }) {
  const [kind, setKind] = useState<'all' | 'given' | 'spent'>('all')
  const [all, setAll] = useState(false)
  const money = new Intl.NumberFormat(locale, { style: 'currency', currency: 'TRY', currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0 })
  const date = new Intl.DateTimeFormat(locale, { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' })
  const rows = entries.filter(e => kind === 'all' || e.kind === kind)
  const shown = all ? rows : rows.slice(0, FIRST)
  return (
    <div>
      <div role="group" className="flex flex-wrap gap-2">
        {(['all', 'given', 'spent'] as const).map(k => (
          <button
            key={k}
            type="button"
            aria-pressed={kind === k}
            onClick={() => setKind(k)}
            className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${kind === k ? 'border-flag bg-flag text-basalt' : 'border-white/15 text-dust hover:border-white/40 hover:text-white'}`}
          >
            {labels.filters[k]} <span className="tabular-nums opacity-60">{k === 'all' ? entries.length : entries.filter(e => e.kind === k).length}</span>
          </button>
        ))}
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[40rem] text-left text-[15px]">
          <thead>
            <tr className="border-b border-white/15 font-pixel text-[12px] text-ash">
              <th scope="col" className="py-3 pr-4 font-normal">{labels.cols.date}</th>
              <th scope="col" className="py-3 pr-4 font-normal">{labels.cols.item}</th>
              <th scope="col" className="py-3 pr-4 font-normal">{labels.cols.category}</th>
              <th scope="col" className="py-3 pr-4 font-normal">{labels.cols.from}</th>
              <th scope="col" className="py-3 text-right font-normal">{labels.cols.value}</th>
            </tr>
          </thead>
          <tbody>
            {shown.map(e => (
              <tr key={e.id} className="border-b border-white/[0.08] align-top">
                <td className="whitespace-nowrap py-3 pr-4 font-pixel text-[12px] text-ash">{e.date ? date.format(new Date(e.date)) : ''}</td>
                <td className="py-3 pr-4 text-white">
                  {e.item}
                  {e.count > 1 && <span className="ml-2 font-pixel text-[12px] text-flag">×{e.count}</span>}
                </td>
                <td className="py-3 pr-4 text-dust">{categoryLabel(labels, e.category)}</td>
                <td className="py-3 pr-4 text-dust">{e.who ?? labels.us}</td>
                <td className={`whitespace-nowrap py-3 text-right tabular-nums ${e.kind === 'spent' ? 'text-dust' : 'text-flag'}`}>
                  {e.amount == null ? <span className="text-[13px] text-ash">{labels.noValue}</span> : `${e.kind === 'spent' ? '−' : '+'}${money.format(e.amount)}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {!all && rows.length > FIRST && (
        <button type="button" onClick={() => setAll(true)} className="mt-6 rounded-full border border-white/15 px-5 py-2 text-sm hover:border-white/40">
          {fmt(labels.more, { count: rows.length })}
        </button>
      )}
      <p className="mt-6 text-sm text-ash">{labels.note}</p>
    </div>
  )
}
