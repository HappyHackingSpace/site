'use client'

import { useRef, useState } from 'react'

export function NewsletterForm() {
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
    setState(res?.ok ? 'done' : (body.error ?? 'Signing up failed. Try again later.'))
  }

  if (state === 'done') return <p className="font-pixel text-[13px] text-flag">You are on the list. See you in the inbox.</p>
  return (
    <form action={submit} onFocus={() => (opened.current ||= Date.now())} className="grid gap-3 sm:grid-cols-[1fr_1.4fr_auto]">
      <label className="sr-only" htmlFor="nl-name">Name</label>
      <input id="nl-name" name="name" required autoComplete="given-name" placeholder="Your name" className="rounded-full border border-white/15 bg-transparent px-4 py-2.5 placeholder:text-ash focus:border-flag" />
      <label className="sr-only" htmlFor="nl-email">Email</label>
      <input id="nl-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="rounded-full border border-white/15 bg-transparent px-4 py-2.5 placeholder:text-ash focus:border-flag" />
      {/* Hidden from people; bots fill it in. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <button disabled={state === 'sending'} className="rounded-full bg-flag px-5 py-2.5 font-medium text-basalt hover:bg-white disabled:opacity-60">
        {state === 'sending' ? 'Signing up' : 'Sign up'}
      </button>
      {state !== 'idle' && state !== 'sending' && <p className="text-sm text-stop sm:col-span-3">{state}</p>}
    </form>
  )
}
