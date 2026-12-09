'use client'

import { useState } from 'react'

export type Chip = {
  id: string
  ref: string
  title: string
  live: string
  href: string
  x: number
  y: number
}

const W = 1200
const H = 640
const CHIP_W = 220
const CHIP_H = 92

// Orthogonal trace between two chip centres, routed through the midpoint.
function trace(a: Chip, b: Chip) {
  const ax = a.x + CHIP_W / 2
  const ay = a.y + CHIP_H / 2
  const bx = b.x + CHIP_W / 2
  const by = b.y + CHIP_H / 2
  const mx = (ax + bx) / 2
  return `M ${ax} ${ay} H ${mx} V ${by} H ${bx}`
}

export function Circuit({ chips, rail }: { chips: Chip[]; rail: { title: string; href: string } }) {
  const [hot, setHot] = useState<string | null>(null)
  const loop = [...chips, chips[0]]

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className="h-auto w-full"
      role="group"
      aria-label="How Happy Hacking Space works, drawn as a circuit"
    >
      <defs>
        <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
          <circle cx="1" cy="1" r="1" className="fill-ink/10" />
        </pattern>
      </defs>
      <rect width={W} height={H} fill="url(#grid)" />

      {/* Rule #1 is the power rail: every block draws from it. */}
      <a href={rail.href}>
        <line x1="40" y1={H - 40} x2={W - 40} y2={H - 40} className="stroke-ink" strokeWidth="3" />
        <text x="40" y={H - 52} className="fill-ink font-mono text-[13px]">
          VCC: {rail.title}
        </text>
      </a>
      {chips.map(c => (
        <line
          key={`vcc-${c.id}`}
          x1={c.x + CHIP_W - 24}
          y1={c.y + CHIP_H}
          x2={c.x + CHIP_W - 24}
          y2={H - 40}
          className="stroke-ink/25"
          strokeDasharray="3 5"
        />
      ))}

      {loop.slice(0, -1).map((c, i) => {
        const d = trace(c, loop[i + 1])
        const lit = hot === c.id || hot === loop[i + 1].id
        return (
          <g key={`t-${c.id}`}>
            <path d={d} fill="none" className={lit ? 'stroke-ink' : 'stroke-ink/40'} strokeWidth="2" />
            <circle r="4" className="fill-flag stroke-ink motion-reduce:hidden" strokeWidth="1.5">
              <animateMotion dur="2.4s" begin={`${i * 0.4}s`} repeatCount="indefinite" path={d} />
            </circle>
          </g>
        )
      })}

      {chips.map(c => (
        <a
          key={c.id}
          href={c.href}
          onMouseEnter={() => setHot(c.id)}
          onMouseLeave={() => setHot(null)}
          onFocus={() => setHot(c.id)}
          onBlur={() => setHot(null)}
          className="group outline-none"
        >
          {Array.from({ length: 6 }, (_, p) => (
            <g key={p}>
              <rect x={c.x + 22 + p * 32} y={c.y - 8} width="10" height="8" className="fill-ink/70" />
              <rect x={c.x + 22 + p * 32} y={c.y + CHIP_H} width="10" height="8" className="fill-ink/70" />
            </g>
          ))}
          <rect
            x={c.x}
            y={c.y}
            width={CHIP_W}
            height={CHIP_H}
            rx="6"
            className={`stroke-ink transition-colors ${hot === c.id ? 'fill-flag' : 'fill-white'} group-focus-visible:fill-flag`}
            strokeWidth="2"
          />
          <circle cx={c.x + 14} cy={c.y + 14} r="3.5" className="fill-ink" />
          <text x={c.x + 26} y={c.y + 19} className="fill-ink/60 font-mono text-[12px]">
            {c.ref}
          </text>
          <text x={c.x + 16} y={c.y + 50} className="fill-ink text-[19px] font-semibold">
            {c.title}
          </text>
          <text x={c.x + 16} y={c.y + 74} className="fill-ink/70 font-mono text-[12.5px]">
            {c.live}
          </text>
        </a>
      ))}
    </svg>
  )
}
