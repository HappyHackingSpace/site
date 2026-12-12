'use client'

import { useRef, useState } from 'react'
import Link from '@/i18n/link'
import { useI18n } from '@/i18n/client'

// `compact` is the footer's version: email only, an arrow to send, and the privacy note under it.
export function NewsletterForm({ compact }: { compact?: boolean }) {
  const { t } = useI18n()
  const tx = t.misc.newsletter
  const [state, setState] = useState<'idle' | 'sending' | 'done' | string>('idle')
  const opened = useRef(0)

  async function submit(form: FormData) {
    setState('sending')
    const res = await fetch('/api/newsletter', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ name: form.get('name'), email: form.get('email'), website: form.get('website'), ts: opened.current })
    }).catch(() => null)
    const body = res ? await res.json().catch(() => ({})) : {}
    setState(res?.ok ? 'done' : (tx[body.error as 'failed' | 'unavailable' | 'rateLimited' | 'badEmail' | 'noName'] ?? tx.failed))
  }

  if (state === 'done') return <p className="font-pixel text-[13px] text-flag">{tx.done}</p>
  if (compact) {
    const [before, after] = tx.note.split('{privacy}')
    return (
      <form action={submit} onFocus={() => (opened.current ||= Date.now())}>
        <div className="flex items-center border-b border-white/15 focus-within:border-flag">
          <label className="sr-only" htmlFor="nl-footer-email">{tx.email}</label>
          <input id="nl-footer-email" name="email" type="email" required autoComplete="email" placeholder={tx.emailPlaceholder} className="min-w-0 flex-1 bg-transparent py-2 text-sm text-white placeholder:text-ash focus:outline-none" />
          <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
          <button disabled={state === 'sending'} aria-label={tx.submit} className="ps-2 py-2 text-base text-ash hover:text-flag disabled:opacity-60 rtl:-scale-x-100">
            →
          </button>
        </div>
        {state !== 'idle' && state !== 'sending' && <p className="mt-2 text-sm text-stop">{state}</p>}
        <p className="mt-2 text-[12px] leading-relaxed text-ash">
          {before}
          <Link href="/privacy" className="underline underline-offset-2 hover:text-white">
            {tx.privacy}
          </Link>
          {after}
        </p>
      </form>
    )
  }
  return (
    <form action={submit} onFocus={() => (opened.current ||= Date.now())} className="grid grid-cols-1 gap-3 sm:grid-cols-[1fr_1.4fr_auto]">
      <label className="sr-only" htmlFor="nl-name">{tx.name}</label>
      <input id="nl-name" name="name" required autoComplete="given-name" placeholder={tx.namePlaceholder} className="rounded-full border border-white/15 bg-transparent px-4 py-2.5 placeholder:text-ash focus:border-flag" />
      <label className="sr-only" htmlFor="nl-email">{tx.email}</label>
      <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="rounded-full border border-white/15 bg-transparent px-4 py-2.5 placeholder:text-ash focus:border-flag" />
      {/* Hidden from people; bots fill it in. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button disabled={state === 'sending'} className="rounded-full bg-flag px-5 py-2.5 font-medium text-basalt hover:bg-white disabled:opacity-60">
        {state === 'sending' ? tx.sending : tx.submit}
      </button>
      {state !== 'idle' && state !== 'sending' && <p className="text-sm text-stop sm:col-span-3">{state}</p>}
    </form>
  )
}
