import type { Metadata } from 'next'
import Image from 'next/image'
import { AddToCart } from '@/components/shop/add-to-cart'
import { Cart } from '@/components/shop/cart'
import { PageHeader } from '@/components/page-header'
import { Label, Panel, Section, text } from '@/components/ui'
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

  return (
    <>
      <PageHeader path="/shop" title={tx.title} lead={fmt(tx.lead, { city })}>
        <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-basalt/80 px-4 py-2 font-pixel text-[12px] text-chalk">
          <span aria-hidden className={`size-2 rounded-full ${open ? 'bg-go' : 'bg-stop'}`} />
          {open ? tx.status.open : tx.status.closed}
        </p>
      </PageHeader>

      <Section>
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1fr_22rem]">
          <ul className="grid min-w-0 grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {products.map((p, i) => (
              <Panel as="li" key={p.id} className="group flex flex-col [perspective:800px]">
                <div
                  className="p-6 transition-transform duration-300 ease-out group-hover:[transform:rotateX(14deg)_rotateY(-16deg)_scale(1.04)] motion-reduce:transition-none"
                  style={{ transform: `rotate(${tilt[i % tilt.length]}deg)` }}
                >
                  <Art product={p} name={names[p.id]} />
                </div>
                <div className="mt-5 flex items-baseline justify-between gap-3">
                  <h2 className={`min-w-0 ${text.h3}`}>{names[p.id]}</h2>
                  <span className={`shrink-0 font-pixel text-[12px] ${p.price === null ? 'text-ash' : 'text-flag'}`}>
                    {p.price === null ? t.client.shop.priceSoon : formatPrice(p.price, lang)}
                  </span>
                </div>
                <p className="mt-1 flex-1 text-sm text-dust">{tx.products[p.id]}</p>
                <div className="mt-4">
                  <AddToCart id={p.id} disabled={!p.available} />
                </div>
              </Panel>
            ))}
          </ul>

          <aside className="min-w-0 lg:sticky lg:top-24 lg:self-start">
            <Cart />
          </aside>
        </div>
      </Section>

      <Section title={tx.meanwhile.title} action={<Label>{tx.meanwhile.label}</Label>}>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <Panel>
            <h3 className={text.h3}>{tx.meanwhile.meetup.title}</h3>
            <p className={`mt-2 ${text.body}`}>{tx.meanwhile.meetup.body}</p>
            <Link href="/events" className={`mt-4 inline-block ${text.link}`}>
              {tx.meanwhile.meetup.link}
            </Link>
          </Panel>
          <Panel>
            <h3 className={text.h3}>{tx.meanwhile.mail.title}</h3>
            <p className={`mt-2 ${text.body}`}>
              {rich(tx.meanwhile.mail.body, { mail: c => <a href={`mailto:${org.email}`} className={`text-white ${text.link}`}>{c}</a> }, { email: org.email })}
            </p>
          </Panel>
        </div>
      </Section>

      <Section title={tx.legal.title} lead={tx.legal.body} action={<Label>{tx.legal.label}</Label>}>
        {/* Registered identity stays verbatim and untranslated: buyers and reviewers match it against the registry. */}
        <Panel className="max-w-3xl">
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-3 text-sm">
            <dt className={text.label}>{tx.legal.seller}</dt>
            <dd className="min-w-0">
              {org.legalName} <span className="text-dust">({org.publicName})</span>
            </dd>
            <dt className={text.label}>{tx.legal.registry}</dt>
            <dd className="min-w-0">{registry}</dd>
            <dt className={text.label}>{tx.legal.address}</dt>
            <dd className="min-w-0">
              <address className="not-italic">
                {org.address.lines.map(l => (
                  <span key={l} className="block">{l}</span>
                ))}
              </address>
            </dd>
            <dt className={text.label}>{tx.legal.email}</dt>
            <dd className="min-w-0 break-words">
              <a href={`mailto:${org.email}`} className={`text-white ${text.link}`}>{org.email}</a>
            </dd>
          </dl>
        </Panel>
      </Section>
    </>
  )
}
