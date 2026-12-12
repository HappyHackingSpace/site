import { describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))
vi.mock('next/cache', () => ({ cacheLife: () => {} }))

const { merge, toEntry } = await import('./ledger')

describe('toEntry', () => {
  it('reads a gift', () => {
    expect(toEntry('r1', { 'Item / Resource': ' Table ', Type: ['Donation'], Category: ['Furniture & Fixtures'], Status: 'Done', 'Est. Cost (TRY)': 100, 'Donor / Supporter / Buyer': 'Ada', 'Date Added': '2025-08-31', Inventory: true })).toEqual({
      id: 'r1', item: 'Table', kind: 'given', category: 'Furniture & Fixtures', done: true, amount: 100, who: 'Ada', date: '2025-08-31', inventory: true, count: 1
    })
  })
  it('treats the association’s own account as no person', () => {
    expect(toEntry('r2', { 'Item / Resource': 'Tripod', Type: ['Spent'], 'Donor / Supporter / Buyer': 'HHS Bank' })).toMatchObject({ kind: 'spent', who: null, done: true, amount: null })
  })
  it('marks open items as not done and skips rows without a name', () => {
    expect(toEntry('r3', { 'Item / Resource': 'Projector', Status: 'Todo' })?.done).toBe(false)
    expect(toEntry('r4', { Status: 'Done' })).toBeNull()
  })
})

describe('merge', () => {
  it('folds identical rows into one with a count and a summed value', () => {
    const kit = toEntry('a', { 'Item / Resource': '1x Kit', Type: ['Donation'], 'Est. Cost (TRY)': 10, 'Donor / Supporter / Buyer': 'Ada', 'Date Added': '2026-09-14' })!
    const other = toEntry('c', { 'Item / Resource': 'Kit', Type: ['Donation'], 'Donor / Supporter / Buyer': 'Bo', 'Date Added': '2026-09-14' })!
    const out = merge([kit, { ...kit, id: 'b' }, other])
    expect(out).toHaveLength(2)
    expect(out[0]).toMatchObject({ item: 'Kit', count: 2, amount: 20 })
  })
})
