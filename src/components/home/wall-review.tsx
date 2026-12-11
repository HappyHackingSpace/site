'use client'

import { useState } from 'react'

export type Candidate = { id: string; kind: 'photo' | 'team' | 'contributor'; src: string; name: string }
const KINDS = [
  ['photo', 'Event photos'],
  ['team', 'Team'],
  ['contributor', 'GitHub contributors']
] as const

export function WallReview({ candidates, initial }: { candidates: Candidate[]; initial: string[] }) {
  const [approved, setApproved] = useState(() => new Set(initial))
  const [kind, setKind] = useState<Candidate['kind']>('photo')
  const [status, setStatus] = useState('')

  const save = async (next: Set<string>) => {
    setApproved(next)
    setStatus('Saving…')
    const res = await fetch('/api/wall-review', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ approved: [...next] }) })
    setStatus(res.ok ? `Saved. ${next.size} approved.` : `Not saved: ${await res.text()}`)
  }
  const toggle = (id: string) => {
    const next = new Set(approved)
    if (!next.delete(id)) next.add(id)
    save(next)
  }
  const shown = candidates.filter(c => c.kind === kind)
  const count = (k: Candidate['kind']) => candidates.filter(c => c.kind === k && approved.has(c.id)).length

  return (
    <div className="mx-auto max-w-7xl px-5 py-16">
      <h1 className="text-4xl font-semibold tracking-tight">Review the photo wall</h1>
      <p className="mt-3 max-w-2xl text-dust">
        Only what you approve here appears on the home page wall. Click a tile to approve it; click again to take it off. Each click saves, and approved event photos are rebuilt into the wall.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-2">
        {KINDS.map(([k, label]) => (
          <button key={k} onClick={() => setKind(k)} className={`rounded-full border px-4 py-1.5 text-sm ${kind === k ? 'border-flag bg-flag text-basalt' : 'border-white/15 hover:border-white/40'}`}>
            {label} {count(k)}/{candidates.filter(c => c.kind === k).length}
          </button>
        ))}
        <span className="ms-auto text-sm text-dust" aria-live="polite">{status}</span>
      </div>
      <ul className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {shown.map(c => {
          const on = approved.has(c.id)
          return (
            <li key={c.id}>
              <button onClick={() => toggle(c.id)} aria-pressed={on} className={`group block w-full overflow-hidden rounded-lg border-2 text-start ${on ? 'border-flag' : 'border-transparent opacity-60 hover:opacity-100'}`}>
                {/* eslint-disable-next-line @next/next/no-img-element -- local review only */}
                <img src={c.src} alt="" loading="lazy" className="aspect-[4/3] w-full bg-white/5 object-contain" />
                <span className="flex items-center justify-between gap-2 px-2 py-1.5 text-xs">
                  <span className="truncate">{c.name}</span>
                  <span className={`shrink-0 ${on ? 'text-flag' : 'text-dust'}`}>{on ? 'On the wall' : 'Off'}</span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
