import { intlOf } from '@/i18n/locales'

// The catalog. A product's id is also its translation key: its name lives at
// client.shop.products[id] (the cart needs it in the browser) and its
// description at shop.products[id]. Prices are in kuruş so totals stay exact;
// null means the price is not set yet and the product cannot be paid for.
export const currency = 'TRY'

export type ProductId = 'pixelated' | 'believeIt' | 'frenz' | 'fanta' | 'minecraft' | 'pack'

export type Product = {
  id: ProductId
  kind: 'sticker' | 'bundle'
  image: string
  price: number | null
  available: boolean
  includes?: readonly ProductId[]
}

const sticker = (id: ProductId, image: string): Product => ({ id, kind: 'sticker', image, price: null, available: true })

export const products: readonly Product[] = [
  sticker('pixelated', '/stickers/pixelated.avif'),
  sticker('believeIt', '/stickers/BELIEVEIT-01.avif'),
  sticker('frenz', '/stickers/FRENZHHS.avif'),
  sticker('fanta', '/stickers/FANTAHHS.avif'),
  sticker('minecraft', '/stickers/Minecraft.avif'),
  {
    id: 'pack',
    kind: 'bundle',
    image: '/stickers/pixelated.avif',
    price: null,
    available: true,
    includes: ['pixelated', 'believeIt', 'frenz', 'fanta', 'minecraft']
  }
]

const byId = new Map<string, Product>(products.map(p => [p.id, p]))
export const findProduct = (id: unknown): Product | undefined => (typeof id === 'string' ? byId.get(id) : undefined)

export const MAX_QTY = 20
// More entries than the catalog has can only come from a forged request.
const MAX_ENTRIES = 50

export type Line = { id: ProductId; qty: number; unitPrice: number | null }
export type Order = { ref: string; currency: typeof currency; lines: (Line & { unitPrice: number })[]; total: number }
export type CartError = 'badCart' | 'unknownItem' | 'badQuantity' | 'tooManyItems' | 'soldOut'

export const isQty = (n: unknown): n is number => Number.isInteger(n) && (n as number) >= 1 && (n as number) <= MAX_QTY

/**
 * Checks a cart from the browser against the catalog. Only ids and quantities
 * are read: prices always come from the catalog, never from the request.
 */
export function validateCart(input: unknown): { ok: true; lines: Line[] } | { ok: false; error: CartError } {
  const items = (input as { items?: unknown } | null)?.items
  if (!Array.isArray(items) || items.length === 0) return { ok: false, error: 'badCart' }
  if (items.length > MAX_ENTRIES) return { ok: false, error: 'tooManyItems' }
  const qty = new Map<ProductId, number>()
  for (const item of items as { id?: unknown; qty?: unknown }[]) {
    const product = findProduct(item?.id)
    if (!product) return { ok: false, error: 'unknownItem' }
    if (!isQty(item.qty)) return { ok: false, error: 'badQuantity' }
    if (!product.available) return { ok: false, error: 'soldOut' }
    qty.set(product.id, (qty.get(product.id) ?? 0) + item.qty)
  }
  if ([...qty.values()].some(n => n > MAX_QTY)) return { ok: false, error: 'badQuantity' }
  return { ok: true, lines: [...qty].map(([id, n]) => ({ id, qty: n, unitPrice: byId.get(id)!.price })) }
}

/** The sum in kuruş, or null while any line has no price yet. */
export function cartTotal(lines: readonly Pick<Line, 'qty' | 'unitPrice'>[]): number | null {
  let total = 0
  for (const l of lines) {
    if (l.unitPrice === null) return null
    total += l.unitPrice * l.qty
  }
  return total
}

/** A payable order, or null when something in it has no price yet. */
export function toOrder(lines: Line[], ref: string): Order | null {
  const total = cartTotal(lines)
  if (total === null) return null
  return { ref, currency, lines: lines as Order['lines'], total }
}

export const formatPrice = (kurus: number, lang: string) =>
  new Intl.NumberFormat(intlOf(lang), { style: 'currency', currency }).format(kurus / 100)
