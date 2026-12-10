'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import { useI18n } from '@/i18n/client'
import { fmt } from '@/i18n/rich'

const COLS = 72
const ROWS = 40

// Classic patterns, as [x, y] offsets.
const PATTERNS = {
  glider: [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]],
  gun: [
      [24, 0], [22, 1], [24, 1], [12, 2], [13, 2], [20, 2], [21, 2], [34, 2], [35, 2], [11, 3], [15, 3], [20, 3], [21, 3], [34, 3],
      [35, 3], [0, 4], [1, 4], [10, 4], [16, 4], [20, 4], [21, 4], [0, 5], [1, 5], [10, 5], [14, 5], [16, 5], [17, 5], [22, 5],
      [24, 5], [10, 6], [16, 6], [24, 6], [11, 7], [15, 7], [12, 8], [13, 8]
  ],
  rPentomino: [[1, 0], [2, 0], [0, 1], [1, 1], [1, 2]],
  acorn: [[1, 0], [3, 1], [0, 2], [1, 2], [4, 2], [5, 2], [6, 2]]
}

type Pattern = keyof typeof PATTERNS

const empty = () => new Uint8Array(COLS * ROWS)

function step(c: Uint8Array) {
  const out = empty()
  for (let y = 0; y < ROWS; y++)
    for (let x = 0; x < COLS; x++) {
      let n = 0
      for (let dy = -1; dy <= 1; dy++)
        for (let dx = -1; dx <= 1; dx++) {
          if (!dx && !dy) continue
          const nx = x + dx, ny = y + dy
          if (nx >= 0 && ny >= 0 && nx < COLS && ny < ROWS) n += c[ny * COLS + nx]
        }
      const i = y * COLS + x
      out[i] = c[i] ? +(n === 2 || n === 3) : +(n === 3)
    }
  return out
}

function stamp(c: Uint8Array, name: Pattern, ox: number, oy: number) {
  const out = c.slice()
  for (const [x, y] of PATTERNS[name]) {
    const px = ox + x, py = oy + y
    if (px >= 0 && py >= 0 && px < COLS && py < ROWS) out[py * COLS + px] = 1
  }
  return out
}

export function LifeSandbox() {
  const t = useI18n().t.life.sandbox
  const [cells, setCells] = useState(() => stamp(empty(), 'glider', 6, 6))
  const [running, setRunning] = useState(false)
  const [gen, setGen] = useState(0)
  const [pattern, setPattern] = useState<Pattern>('glider')
  const painting = useRef<0 | 1 | null>(null)

  useEffect(() => {
    if (!running) return
    const id = setInterval(() => {
      setCells(step)
      setGen(g => g + 1)
    }, 70)
    return () => clearInterval(id)
  }, [running])

  const set = useCallback((i: number, v: 0 | 1) => setCells(c => {
    if (c[i] === v) return c
    const out = c.slice()
    out[i] = v
    return out
  }), [])

  const load = (name: Pattern) => {
    setPattern(name)
    setGen(0)
    setCells(stamp(empty(), name, name === 'gun' ? 2 : Math.floor(COLS / 2) - 3, name === 'gun' ? 2 : name === 'glider' ? 6 : Math.floor(ROWS / 2) - 2))
  }

  const population = cells.reduce((a, b) => a + b, 0)

  return (
    <div>
      <div className="flex flex-wrap items-center gap-2 font-pixel text-[12px]">
        {(Object.keys(PATTERNS) as Pattern[]).map(name => (
          <button
            key={name}
            type="button"
            onClick={() => load(name)}
            aria-pressed={pattern === name}
            className={`rounded-full border px-3 py-1.5 ${pattern === name ? 'border-flag bg-flag text-basalt' : 'border-white/15 hover:border-white/40'}`}
          >
            {t.patterns[name]}
          </button>
        ))}
        <span className="ml-auto text-ash">
          {fmt(t.status, { gen, alive: population })}
        </span>
      </div>
      <p className="mt-3 min-h-6 text-dust">{t.notes[pattern]}</p>
      <div
        className="mt-4 grid touch-none select-none gap-px overflow-hidden rounded-lg border border-white/10 bg-white/[0.04]"
        style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
        onPointerUp={() => (painting.current = null)}
        onPointerLeave={() => (painting.current = null)}
        role="grid"
        aria-label={fmt(t.board, { alive: population })}
      >
        {Array.from(cells, (on, i) => (
          <span
            key={i}
            onPointerDown={() => {
              painting.current = on ? 0 : 1
              set(i, painting.current)
            }}
            onPointerEnter={() => painting.current !== null && set(i, painting.current)}
            className={`aspect-square ${on ? 'bg-flag' : 'bg-basalt hover:bg-white/10'}`}
          />
        ))}
      </div>
      <div className="mt-4 flex flex-wrap gap-3">
        <button type="button" onClick={() => setRunning(r => !r)} className="rounded-full bg-flag px-5 py-2.5 font-medium text-basalt hover:bg-white">
          {running ? t.pause : t.run}
        </button>
        <button
          type="button"
          onClick={() => {
            setCells(step)
            setGen(g => g + 1)
          }}
          className="rounded-full border border-white/20 px-5 py-2.5 hover:border-flag hover:text-flag"
        >
          {t.step}
        </button>
        <button
          type="button"
          onClick={() => {
            setRunning(false)
            setGen(0)
            setCells(empty())
          }}
          className="rounded-full border border-white/20 px-5 py-2.5 hover:border-flag hover:text-flag"
        >
          {t.clear}
        </button>
        <span className="self-center font-pixel text-[11px] text-ash">{t.draw}</span>
      </div>
    </div>
  )
}
