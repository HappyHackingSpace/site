import type { Order } from './shop'

export type PaymentProvider = {
  /** Starts a hosted payment page for the order and returns where to send the buyer. */
  createCheckout(order: Order): Promise<{ url: string }>
}

// Providers plug in here, keyed by the value of PAYMENT_PROVIDER. None is
// registered yet: HHS has no merchant account, and Turkish law requires the
// distance sales contract, pre-information form and return policy to be
// published before anyone can pay. To add one (iyzico or PayTR for Turkish
// cards and installments, or Stripe), write a PaymentProvider that calls the
// provider's HTTP API with fetch, reading its keys from env, and register it
// below, for example `paytr: () => paytr(process.env.PAYTR_MERCHANT_KEY!)`.
// Confirm the payment from the provider's server callback, never from the
// buyer's redirect, before handing anything over.
const providers: Record<string, () => PaymentProvider> = {}

/** The configured provider, or null while payments are closed. */
export function paymentProvider(): PaymentProvider | null {
  const name = process.env.PAYMENT_PROVIDER
  return (name && Object.hasOwn(providers, name) && providers[name]()) || null
}
