import { paymentProvider } from '@/lib/payments'
import { toOrder, validateCart } from '@/lib/shop'

// A real cart is a few dozen bytes; refuse anything that could only be abuse.
const MAX_BODY = 4096

// Errors are codes; the cart shows them in the reader's language.
export async function POST(req: Request) {
  const raw = await req.text().catch(() => '')
  if (raw.length > MAX_BODY) return Response.json({ error: 'badCart' }, { status: 413 })
  let body: unknown
  try {
    body = JSON.parse(raw)
  } catch {
    return Response.json({ error: 'badCart' }, { status: 400 })
  }

  const cart = validateCart(body)
  if (!cart.ok) return Response.json({ error: cart.error }, { status: 400 })

  const provider = paymentProvider()
  if (!provider) return Response.json({ error: 'paymentsClosed' }, { status: 503 })

  const order = toOrder(cart.lines, crypto.randomUUID())
  if (!order) return Response.json({ error: 'notPriced' }, { status: 409 })

  try {
    const { url } = await provider.createCheckout(order)
    return Response.json({ url })
  } catch {
    return Response.json({ error: 'failed' }, { status: 502 })
  }
}
