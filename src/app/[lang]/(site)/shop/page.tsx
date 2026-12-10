import type { Metadata } from 'next'
import Image from 'next/image'
import { AddToCart } from '@/components/shop/add-to-cart'
import { Cart } from '@/components/shop/cart'
import { PageHeader } from '@/components/page-header'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { org, registry } from '@/lib/organization'
import { paymentProvider } from '@/lib/payments'
import { findProduct, formatPrice, products, type Product } from '@/lib/shop'

export async function generateMetadata(): Promise<Metadata> {
  const { t, city } = await getT()
  return { title: t.shop.meta.title, description: fmt(t.shop.meta.description, { city }) }
}

// The same slight tilts as the stickers page, so the shop reads as the same table.
const tilt = [-4, 3, -2, 5, -3, 2]

function Art({ product, name }: { product: Product; name: string }) {
  if (!product.includes) return <Image src={product.image} alt={name} width={400} height={400} className="aspect-square w-full object-contain drop-shadow-[0_12px_18px_rgba(0,0,0,0.6)]" />
  return (
    <div role="img" aria-label={name} className="relative aspect-square w-full">
      {product.includes.map((id, i, all) => (
        <Image
          key={id}
          src={findProduct(id)!.image}
          alt=""
          width={200}
          height={200}
          className="absolute top-1/2 w-1/2 -translate-y-1/2 object-contain drop-shadow-[0_8px_12px_rgba(0,0,0,0.6)]"
          style={{ insetInlineStart: `${(i / (all.length - 1)) * 50}%`, rotate: `${tilt[i]}deg`, zIndex: i }}
        />
      ))}
    </div>
  )
}

export default async function ShopPage() {
  const { t, city, lang } = await getT()
  const tx = t.shop
  const names = t.client.shop.products
  const open = paymentProvider() !== null
  const link = 'text-white underline decoration-flag underline-offset-4'

  return (
    <>
      <PageHeader path="/shop" title={tx.title} lead={fmt(tx.lead, { city })}>
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-basalt/80 px-4 py-2 font-pixel text-[12px] text-chalk">
          <span aria-hidden className={`size-2 rounded-full ${open ? 'bg-go' : 'bg-stop'}`} />
          {open ? tx.status.open : tx.status.closed}
        </p>
      </PageHeader>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pt-16 lg:grid-cols-[1fr_22rem]">
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          {products.map((p, i) => (
            <li key={p.id} className="group flex flex-col rounded-2xl border border-white/[0.08] p-5 [perspective:800px]">
              <div
                className="rounded-2xl bg-white/[0.03] p-6 transition-transform duration-300 ease-out group-hover:[transform:rotateX(14deg)_rotateY(-16deg)_scale(1.04)] motion-reduce:transition-none"
                style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}
              >
                <Art product={p} name={names[p.id]} />
              </div>
              <div className="mt-5 flex items-baseline justify-between gap-3">
                <h2 className="font-medium">{names[p.id]}</h2>
                <span className={`shrink-0 font-pixel text-[11px] ${p.price === null ? 'text-ash' : 'text-flag'}`}>
                  {p.price === null ? t.client.shop.priceSoon : formatPrice(p.price, lang)}
                </span>
              </div>
              <p className="mt-1 flex-1 text-sm text-dust">{tx.products[p.id]}</p>
              <div className="mt-4">
                <AddToCart id={p.id} disabled={!p.available} />
              </div>
            </li>
          ))}
        </ul>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <Cart />
        </aside>
      </div>

      <section className="mx-auto max-w-7xl px-5 pt-20">
        <p className="font-pixel text-[12px] text-ash">{tx.meanwhile.label}</p>
        <h2 className="mt-2 text-2xl font-semibold tracking-tight">{tx.meanwhile.title}</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-white/10 p-6">
            <h3 className="font-dot text-2xl font-black text-flag">{tx.meanwhile.meetup.title}</h3>
            <p className="mt-2 text-dust">{tx.meanwhile.meetup.body}</p>
            <Link href="/events" className="mt-4 inline-block font-pixel text-[12px] text-flag hover:underline">
              {tx.meanwhile.meetup.link}
            </Link>
          </div>
          <div className="rounded-xl border border-white/10 p-6">
            <h3 className="font-dot text-2xl font-black text-flag">{tx.meanwhile.mail.title}</h3>
            <p className="mt-2 text-dust">
              {rich(tx.meanwhile.mail.body, { mail: c => <a href={`mailto:${org.email}`} className={link}>{c}</a> }, { email: org.email })}
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 pt-20 lg:grid-cols-[1fr_1fr]">
        <div>
          <p className="font-pixel text-[12px] text-ash">{tx.legal.label}</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight">{tx.legal.title}</h2>
          <p className="mt-3 text-dust">{tx.legal.body}</p>
        </div>
        {/* Registered identity stays verbatim and untranslated: buyers and reviewers match it against the registry. */}
        <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 rounded-xl border border-white/10 p-6 text-sm">
          <dt className="font-pixel text-[12px] text-ash">{tx.legal.seller}</dt>
          <dd>
            {org.legalName} <span className="text-dust">({org.publicName})</span>
          </dd>
          <dt className="font-pixel text-[12px] text-ash">{tx.legal.registry}</dt>
          <dd>{registry}</dd>
          <dt className="font-pixel text-[12px] text-ash">{tx.legal.address}</dt>
          <dd>
            <address className="not-italic">
              {org.address.lines.map(l => (
                <span key={l} className="block">{l}</span>
              ))}
            </address>
          </dd>
          <dt className="font-pixel text-[12px] text-ash">{tx.legal.email}</dt>
          <dd>
            <a href={`mailto:${org.email}`} className={link}>{org.email}</a>
          </dd>
        </dl>
      </section>
    </>
  )
}
