'use client'

import { useRef, useState } from 'react'
import { useI18n } from '@/i18n/client'

export function NewsletterForm() {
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
