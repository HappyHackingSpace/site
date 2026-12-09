'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { CornerDownLeft } from 'lucide-react'
import type { SearchItem } from '@/lib/lab-data'

const STOP = new Set(['the', 'a', 'an', 'is', 'to', 'of', 'do', 'i', 'can', 'what', 'in', 'on', 'for', 'and', 'at', 'how', 'who', 'hhs'])

const tokens = (s: string) =>
  s
    .toLocaleLowerCase('tr')
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .split(/[^a-z0-9#]+/)
    .filter(t => t.length > 1 && !STOP.has(t))

function search(index: SearchItem[], query: string) {
  const q = tokens(query)
  if (!q.length) return []
  return index
    .map(item => {
      const title = tokens(item.title).join(' ')
      const rest = tokens(`${item.detail} ${item.keywords}`).join(' ')
      let score = 0
      for (const t of q) {
        if (title.includes(t)) score += 4
        if (rest.includes(t)) score += 1
      }
      return { item, score: score ? score + item.weight : 0 }
    })
    .filter(r => r.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 6)
    .map(r => r.item)
}

export function AskBar({ index, prompts }: { index: SearchItem[]; prompts: string[] }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const input = useRef<HTMLInputElement>(null)
  const results = useMemo(() => search(index, query), [index, query])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest('input, textarea')
      if (e.key === '/' && !typing) {
        e.preventDefault()
        input.current?.focus()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const open = (item: SearchItem) => {
    window.location.href = item.href
  }

  return (
    <div className="mx-auto w-full max-w-2xl text-left">
      <form
        role="search"
        onSubmit={e => {
          e.preventDefault()
          if (results[active]) open(results[active])
        }}
        className="flex items-center gap-3 rounded-2xl border border-rule bg-white px-4 py-3.5 shadow-[0_1px_0_rgba(16,17,20,0.04),0_12px_32px_-12px_rgba(16,17,20,0.18)] focus-within:border-ink/40"
      >
        <kbd className="rounded-md border border-rule px-1.5 py-0.5 font-mono text-xs text-graphite">/</kbd>
        <label htmlFor="ask" className="sr-only">
          Search events, projects, people and pages
        </label>
        <input
          ref={input}
          id="ask"
          value={query}
          onChange={e => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={e => {
            if (e.key === 'ArrowDown') setActive(a => Math.min(a + 1, results.length - 1))
            if (e.key === 'ArrowUp') setActive(a => Math.max(a - 1, 0))
            if (e.key === 'Escape') setQuery('')
          }}
          placeholder="When is the next meetup?"
          autoComplete="off"
          className="flex-1 bg-transparent text-lg text-ink outline-none placeholder:text-graphite/70"
          aria-controls="ask-results"
          aria-activedescendant={results[active] ? `ask-${active}` : undefined}
        />
        <button
          type="submit"
          aria-label="Open the top result"
          className="grid size-9 place-items-center rounded-xl bg-ink text-paper transition-opacity disabled:opacity-30"
          disabled={!results.length}
        >
          <CornerDownLeft size={16} />
        </button>
      </form>

      {query ? (
        <ul id="ask-results" role="listbox" className="mt-3 overflow-hidden rounded-2xl border border-rule bg-white">
          {results.length ? (
            results.map((r, i) => (
              <li
                key={`${r.kind}-${r.href}-${r.title}`}
                id={`ask-${i}`}
                role="option"
                aria-selected={i === active}
              >
                <a
                  href={r.href}
                  onMouseEnter={() => setActive(i)}
                  className={`grid grid-cols-[5rem_1fr] gap-4 border-b border-rule px-5 py-3.5 last:border-0 ${i === active ? 'bg-paper' : ''}`}
                >
                  <span className="pt-0.5 font-mono text-xs text-graphite">{r.kind}</span>
                  <span>
                    <span className="block font-medium text-ink">{r.title}</span>
                    <span className="line-clamp-1 text-sm text-graphite">{r.detail}</span>
                  </span>
                </a>
              </li>
            ))
          ) : (
            <li className="px-5 py-4 text-sm text-graphite">
              Nothing matches &ldquo;{query}&rdquo;. Try an event name, a tool like vt, or &ldquo;join&rdquo;.
            </li>
          )}
        </ul>
      ) : (
        <div className="mt-4 flex flex-wrap justify-center gap-2">
          {prompts.map(p => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setQuery(p)
                input.current?.focus()
              }}
              className="rounded-full border border-rule bg-white px-3.5 py-1.5 text-sm text-graphite transition-colors hover:border-ink/30 hover:text-ink"
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
