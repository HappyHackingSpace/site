import { describe, expect, it } from 'vitest'
import { cartTotal, MAX_QTY, products, toOrder, validateCart } from './shop'

describe('server-side cart validation', () => {
  it('accepts known ids and takes prices from the catalog, not the request', () => {
    const r = validateCart({ items: [{ id: 'frenz', qty: 2, price: 1 }] })
    expect(r).toEqual({ ok: true, lines: [{ id: 'frenz', qty: 2, unitPrice: null }] })
  })

  it('rejects unknown ids', () => {
    expect(validateCart({ items: [{ id: 'tshirt', qty: 1 }] })).toEqual({ ok: false, error: 'unknownItem' })
    expect(validateCart({ items: [{ id: 'toString', qty: 1 }] })).toEqual({ ok: false, error: 'unknownItem' })
  })

  it('rejects quantities outside 1..20', () => {
    for (const qty of [0, -1, 1.5, MAX_QTY + 1, '2', null]) expect(validateCart({ items: [{ id: 'fanta', qty }] })).toEqual({ ok: false, error: 'badQuantity' })
  })

  it('merges repeated ids and still caps the quantity', () => {
    expect(validateCart({ items: [{ id: 'pack', qty: 3 }, { id: 'pack', qty: 4 }] })).toEqual({ ok: true, lines: [{ id: 'pack', qty: 7, unitPrice: null }] })
    expect(validateCart({ items: [{ id: 'pack', qty: 15 }, { id: 'pack', qty: 15 }] })).toEqual({ ok: false, error: 'badQuantity' })
  })

  it('rejects malformed and oversized carts', () => {
    for (const body of [null, {}, { items: [] }, { items: 'pack' }, 'pack']) expect(validateCart(body)).toEqual({ ok: false, error: 'badCart' })
    expect(validateCart({ items: Array.from({ length: 51 }, () => ({ id: 'pack', qty: 1 })) })).toEqual({ ok: false, error: 'tooManyItems' })
  })

  it('has no total and no payable order while a price is unknown', () => {
    expect(cartTotal([{ qty: 2, unitPrice: 500 }, { qty: 1, unitPrice: null }])).toBeNull()
    expect(cartTotal([{ qty: 2, unitPrice: 500 }, { qty: 1, unitPrice: 250 }])).toBe(1250)
    expect(toOrder([{ id: 'frenz', qty: 1, unitPrice: null }], 'ref')).toBeNull()
    expect(toOrder([{ id: 'frenz', qty: 3, unitPrice: 1500 }], 'ref')).toMatchObject({ ref: 'ref', currency: 'TRY', total: 4500 })
  })

  it('seeds only the stickers that exist, unpriced', () => {
    expect(products.map(p => p.id)).toEqual(['pixelated', 'believeIt', 'frenz', 'fanta', 'minecraft', 'pack'])
    expect(products.every(p => p.price === null)).toBe(true)
  })
})
