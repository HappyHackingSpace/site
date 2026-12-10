'use client'

import Image from 'next/image'
import { useState } from 'react'
import { useI18n } from '@/i18n/client'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { org } from '@/lib/organization'
import { cartTotal, findProduct, formatPrice, MAX_QTY, type ProductId } from '@/lib/shop'
import { clearCart, count, setQty, useCart } from './cart-store'

type Checkout = Exclude<keyof ReturnType<typeof useI18n>['t']['shop']['checkout'], 'button' | 'sending'>

const step = 'flex size-8 items-center justify-center rounded-full border border-white/15 font-pixel text-sm hover:border-flag hover:text-flag disabled:opacity-40 disabled:hover:border-white/15 disabled:hover:text-inherit'

export function Cart() {
  const { t, lang } = useI18n()
  const tx = t.shop
  const { items, note } = useCart()
  const [status, setStatus] = useState<'idle' | 'sending' | Checkout>('idle')

  const lines = (Object.entries(items) as [ProductId, number][]).map(([id, qty]) => ({ id, qty, product: findProduct(id)!, name: tx.products[id] }))
  const total = cartTotal(lines.map(l => ({ qty: l.qty, unitPrice: l.product.price })))
  const n = count(items)

  const change = (id: ProductId, name: string, qty: number) => {
    setStatus('idle')
    setQty(id, qty, () => (qty > 0 ? fmt(tx.cart.changed, { name, n: Math.min(qty, MAX_QTY) }) : fmt(tx.cart.removed, { name })))
  }

  async function checkout() {
    setStatus('sending')
    const res = await fetch('/api/checkout', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ items: lines.map(({ id, qty }) => ({ id, qty })) })
    }).catch(() => null)
    const body = (res ? await res.json().catch(() => ({})) : {}) as { url?: string; error?: string }
    if (res?.ok && body.url) return window.location.assign(body.url)
    setStatus(body.error && body.error in tx.checkout ? (body.error as Checkout) : 'failed')
  }

  const message =
    status === 'paymentsClosed'
      ? rich(
          tx.checkout.paymentsClosed,
          {
            meetup: c => <Link href="/events" className="text-white underline decoration-flag underline-offset-4">{c}</Link>,
            mail: c => <a href={`mailto:${org.email}`} className="text-white underline decoration-flag underline-offset-4">{c}</a>
          },
          { email: org.email }
        )
      : status !== 'idle' && status !== 'sending'
        ? fmt(tx.checkout[status], { email: org.email, max: MAX_QTY })
        : null

  return (
    <section aria-labelledby="cart-title" className="rounded-2xl border border-white/10 bg-panel p-5">
      <div className="flex items-baseline justify-between gap-3">
        <h2 id="cart-title" className="font-pixel text-[13px] text-ash">
          <bdi dir="ltr">guest@hhs:<span className="text-flag">~/{tx.cart.title}</span>$</bdi>
        </h2>
        <span className="font-pixel text-[11px] text-dust">{fmt(tx.cart.count, { n })}</span>
      </div>

      <p role="status" aria-live="polite" className="sr-only">{note}</p>

      {lines.length === 0 ? (
        <p className="mt-6 text-dust">{tx.cart.empty}</p>
      ) : (
        <ul className="mt-5 divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {lines.map(({ id, qty, product, name }) => (
            <li key={id} className="flex items-center gap-3 py-3">
              <Image src={product.image} alt="" width={48} height={48} className="size-12 shrink-0 object-contain" />
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium">{name}</p>
                <p className="font-pixel text-[11px] text-ash">{product.price === null ? tx.priceSoon : formatPrice(product.price, lang)}</p>
              </div>
              <div className="flex items-center gap-2">
                <button type="button" aria-label={fmt(tx.cart.less, { name })} onClick={() => change(id, name, qty - 1)} className={step}>
                  −
                </button>
                <span className="w-6 text-center font-pixel text-sm tabular-nums">{qty}</span>
                <button type="button" aria-label={fmt(tx.cart.more, { name })} title={qty >= MAX_QTY ? fmt(tx.cart.max, { n: MAX_QTY }) : undefined} disabled={qty >= MAX_QTY} onClick={() => change(id, name, qty + 1)} className={step}>
                  +
                </button>
                <button type="button" aria-label={fmt(tx.cart.remove, { name })} onClick={() => change(id, name, 0)} className="ms-1 flex size-8 items-center justify-center text-ash hover:text-stop">
                  <span aria-hidden>×</span>
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      {lines.length > 0 && (
        <>
          <div className="mt-4 flex items-baseline justify-between gap-3">
            <span className="font-pixel text-[12px] text-ash">{tx.cart.total}</span>
            {total === null ? <span className="text-end text-sm text-dust">{tx.cart.totalLater}</span> : <span className="font-pixel text-lg text-flag">{formatPrice(total, lang)}</span>}
          </div>
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={checkout} disabled={status === 'sending'} className="rounded-full bg-flag px-5 py-2.5 font-medium text-basalt hover:bg-white disabled:opacity-60">
              {status === 'sending' ? tx.checkout.sending : tx.checkout.button}
            </button>
            <button
              type="button"
              onClick={() => {
                setStatus('idle')
                clearCart(tx.cart.cleared)
              }}
              className="text-sm text-dust underline-offset-4 hover:text-white hover:underline"
            >
              {tx.cart.clear}
            </button>
          </div>
        </>
      )}

      <div aria-live="polite">
        {message && <p className={`mt-4 text-sm leading-relaxed ${status === 'paymentsClosed' ? 'text-chalk' : 'text-stop'}`}>{message}</p>}
      </div>
    </section>
  )
}
