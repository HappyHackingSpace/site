'use client'

import { useI18n } from '@/i18n/client'
import { fmt } from '@/i18n/rich'
import { MAX_QTY, type ProductId } from '@/lib/shop'
import { count, setQty, useCart } from './cart-store'

export function AddToCart({ id, disabled }: { id: ProductId; disabled?: boolean }) {
  const { t } = useI18n()
  const tx = t.shop
  const { items } = useCart()
  const qty = items[id] ?? 0
  const name = tx.products[id]
  return (
    <div className="flex items-center gap-3">
      <button
        type="button"
        disabled={disabled || qty >= MAX_QTY}
        aria-label={fmt(tx.addNamed, { name })}
        onClick={() => setQty(id, qty + 1, next => fmt(tx.cart.added, { name, n: count(next) }))}
        className="rounded-full bg-flag px-4 py-2 text-sm font-medium text-basalt hover:bg-white disabled:opacity-50 disabled:hover:bg-flag"
      >
        {tx.add}
      </button>
      {qty > 0 && <span className="font-pixel text-[11px] text-flag">{fmt(tx.inCart, { n: qty })}</span>}
    </div>
  )
}
