import 'server-only'
import { cacheLife } from 'next/cache'
import { bannedNames } from '@/lib/banned'

// The association's own record of what it was given and what it spent, kept in
// Airtable. The token is AIRTABLE_LEDGER_PAT; without it the ledger is not shown.
const BASE = 'appKfmTrC8b23hJNQ'
const TABLE = 'Donations'
// Notes and attachments stay in Airtable: they can hold receipts and private details.
const FIELDS = ['Item / Resource', 'Type', 'Category', 'Status', 'Est. Cost (TRY)', 'Donor / Supporter / Buyer', 'Date Added', 'Date Fulfilled', 'Inventory']

export type LedgerEntry = {
  id: string
  item: string
  kind: 'given' | 'spent'
  category: string | null
  done: boolean
  amount: number | null
  // null when the association paid from its own account.
  who: string | null
  date: string | null
  inventory: boolean
  // Identical rows (five of the same kit from one giver on one day) are shown as one.
  count: number
}

type Fields = Partial<{
  'Item / Resource': string
  Type: string[]
  Category: string[]
  Status: string
  'Est. Cost (TRY)': number
  'Donor / Supporter / Buyer': string
  'Date Added': string
  'Date Fulfilled': string
  Inventory: boolean
}>

export const toEntry = (id: string, f: Fields): LedgerEntry | null => {
  const item = f['Item / Resource']?.trim().replace(/^\d+\s*x\s+/i, '')
  if (!item) return null
  const who = f['Donor / Supporter / Buyer']?.trim() || null
  const kind = f.Type?.includes('Spent') ? 'spent' : 'given'
  return {
    id,
    item,
    kind,
    category: f.Category?.[0] ?? null,
    done: f.Status !== 'Todo',
    amount: f['Est. Cost (TRY)'] ?? null,
    who: kind === 'spent' || who === 'HHS Bank' ? null : who,
    date: f['Date Fulfilled'] ?? f['Date Added'] ?? null,
    inventory: !!f.Inventory,
    count: 1
  }
}

export const merge = (entries: LedgerEntry[]) => {
  const out = new Map<string, LedgerEntry>()
  for (const e of entries) {
    // Open needs are one wish however often they were added; done rows also match on giver and day.
    const key = [e.item.toLowerCase(), e.kind, e.done, e.done ? e.who : '', e.done ? e.date : ''].join('|')
    const seen = out.get(key)
    if (!seen) out.set(key, { ...e })
    else {
      seen.count++
      seen.amount = seen.amount == null && e.amount == null ? null : (seen.amount ?? 0) + (e.amount ?? 0)
    }
  }
  return [...out.values()]
}

export async function getLedger(): Promise<LedgerEntry[] | null> {
  'use cache'
  cacheLife('hours')
  const token = process.env.AIRTABLE_LEDGER_PAT
  if (!token) return null
  const banned = bannedNames()
  const out: LedgerEntry[] = []
  let offset: string | undefined
  try {
    do {
      const q = new URLSearchParams({ pageSize: '100' })
      FIELDS.forEach(f => q.append('fields[]', f))
      if (offset) q.set('offset', offset)
      const res = await fetch(`https://api.airtable.com/v0/${BASE}/${encodeURIComponent(TABLE)}?${q}`, {
        headers: { Authorization: `Bearer ${token}` }
      })
      if (!res.ok) return null
      const page = (await res.json()) as { records: { id: string; fields: Fields }[]; offset?: string }
      for (const r of page.records) {
        const e = toEntry(r.id, r.fields)
        if (e && !(e.who && banned.some(n => e.who!.toLowerCase().includes(n)))) out.push(e)
      }
      offset = page.offset
    } while (offset)
  } catch {
    return null
  }
  return merge(out).sort((a, b) => (b.date ?? '').localeCompare(a.date ?? ''))
}
