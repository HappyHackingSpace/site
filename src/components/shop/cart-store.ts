'use client'

import { useSyncExternalStore } from 'react'
import { findProduct, isQty, MAX_QTY, type ProductId } from '@/lib/shop'

export type CartItems = Partial<Record<ProductId, number>>
type State = { items: CartItems; note: string }

const KEY = 'hhs-cart'
const EMPTY: State = { items: {}, note: '' }
const listeners = new Set<() => void>()
let state: State | null = null

// Stored carts outlive catalog changes and can be edited by hand: keep only
// what the shop still sells, in quantities the server will accept.
function load(): State {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? '{}') as Record<string, unknown>
    const items: CartItems = {}
    for (const [id, qty] of Object.entries(raw)) if (findProduct(id) && isQty(qty)) items[id as ProductId] = qty
    return { items, note: '' }
  } catch {
    return EMPTY
  }
}

const snapshot = () => (state ??= load())

function subscribe(listener: () => void) {
  listeners.add(listener)
  // Another tab changed the cart.
  const sync = (e: StorageEvent) => {
    if (e.key !== KEY) return
    state = null
    listener()
  }
  window.addEventListener('storage', sync)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', sync)
  }
}

function commit(items: CartItems, note: string) {
  state = { items, note }
  try {
    localStorage.setItem(KEY, JSON.stringify(items))
  } catch {
    // Private mode or a full quota: the cart still works for this visit.
  }
  listeners.forEach(l => l())
}

export const count = (items: CartItems) => Object.values(items).reduce((n, q) => n + (q ?? 0), 0)

/** Sets a product's quantity (0 removes it); `note` is announced to screen readers. */
export function setQty(id: ProductId, qty: number, note: (items: CartItems) => string) {
  const items = { ...snapshot().items }
  if (qty <= 0) delete items[id]
  else items[id] = Math.min(qty, MAX_QTY)
  commit(items, note(items))
}

export const clearCart = (note: string) => commit({}, note)

export function useCart() {
  return useSyncExternalStore(subscribe, snapshot, () => EMPTY)
}
