'use client'

import Link from '@/i18n/link'
import { useEffect, useState } from 'react'
import { TerminalButton } from '@/components/terminal/terminal'
import { useI18n } from '@/i18n/client'
import { fmt } from '@/i18n/rich'

const N = 9

// Seed a mirrored pattern from the tool's name, like an identicon, so every
// tool always gets the same starting shape.
function seed(name: string) {
  let h = 2166136261
  for (const c of name) h = Math.imul(h ^ c.charCodeAt(0), 16777619)
  const cells = new Uint8Array(N * N)
  for (let y = 2; y < N - 2; y++)
    for (let x = 2; x <= 4; x++) {
      h = Math.imul(h ^ (h >>> 13), 1274126177)
      const on = (h >>> 0) % 100 < 52 ? 1 : 0
      cells[y * N + x] = on
      cells[y * N + (N - 1 - x)] = on
    }
  return cells
}

function step(c: Uint8Array) {
  const out = new Uint8Array(N * N)
  for (let y = 0; y < N; y++)
    for (let x = 0; x < N; x++) {
      let n = 0
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++)
          if ((dx || dy) && c[((y + dy + N) % N) * N + ((x + dx + N) % N)]) n++
      out[y * N + x] = c[y * N + x] ? +(n === 2 || n === 3) : +(n === 3)
    }
  return out
}

export function ToolCard({
  name,
  meaning,
  summary,
  repo,
  stars
}: {
  name: string
  meaning?: string
  summary: string
  repo: string
  stars: number
}) {
  const { t } = useI18n()
  const [cells, setCells] = useState(() => seed(name))
  const [live, setLive] = useState(false)

  useEffect(() => {
    if (!live) return
    let gen = 0
    // Hovering runs the tool's pattern through Life; it resets so it never dies out for good.
    const id = setInterval(() => {
      gen++
      setCells(c => (gen % 24 === 0 ? seed(name) : step(c)))
    }, 120)
    return () => {
      clearInterval(id)
      setCells(seed(name))
    }
  }, [live, name])

  return (
    <li
      className="group relative flex flex-col rounded-xl border border-white/10 bg-white/[0.02] p-5 transition-colors hover:border-flag/50 hover:bg-white/[0.04]"
      onPointerEnter={() => !matchMedia('(prefers-reduced-motion: reduce)').matches && setLive(true)}
      onPointerLeave={() => setLive(false)}
    >
      <div className="flex items-start justify-between">
        <div className="grid grid-cols-9 gap-[2px]" aria-hidden="true">
          {Array.from(cells, (on, i) => (
            <span key={i} className={`size-[7px] ${on ? 'bg-flag' : 'bg-white/[0.06]'}`} />
          ))}
        </div>
        <span className="font-pixel text-[11px] text-ash">{stars}★</span>
      </div>
      <Link href={`/projects/${repo.split('/').pop()}`} className="mt-5 after:absolute after:inset-0">
        <span className="text-lg font-semibold tracking-tight group-hover:text-flag">{name}</span>
        {meaning && <span className="ms-2 font-pixel text-[11px] text-ash">{fmt(t.home.tool.kurdishFor, { meaning })}</span>}
      </Link>
      <p className="mt-2 flex-1 text-[15px] leading-snug text-dust">{summary}</p>
      <TerminalButton command={`man ${name}`} className="relative z-10 mt-4 self-start font-pixel text-[11px] text-ash hover:text-flag">
        $ man {name}
      </TerminalButton>
    </li>
  )
}
