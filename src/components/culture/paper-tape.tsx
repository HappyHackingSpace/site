'use client'

import { useState } from 'react'
import { encode, LTRS } from '@/lib/ita2'

type Labels = { read: string; chart: string; caption: string }

const COL = 14
const LEADER = 6
const HOLES = [18, 36, 66, 84, 102]

/**
 * HHS as a 1955 teleprinter would have announced it: punched tape, five holes a
 * letter. Pointing at the message reads it out; the line after the message
 * doesn't, so it has to be decoded by hand with the chart.
 */
export function PaperTape({ message, hidden, labels }: { message: string; hidden: string; labels: Labels }) {
  const msg = encode(message)
  const tail = encode(hidden)
  const frames = [...Array(LEADER).fill(null), ...msg, ...Array(LEADER * 2).fill(null), ...tail, ...Array(LEADER).fill(null)]
  const [at, setAt] = useState<number | null>(null)
  const readout = at === null ? '' : msg.slice(0, at + 1).filter(f => f.char.length === 1).map(f => f.char).join('')
  const width = frames.length * COL

  return (
    <figure>
      <div className="-mx-5 overflow-x-auto px-5 pb-2 lg:mx-0 lg:px-0" tabIndex={0} aria-label={labels.read}>
        <svg width={width} height={120} viewBox={`0 0 ${width} 120`} className="block" role="img" aria-label={message}>
          <rect x={0} y={4} width={width} height={112} rx={2} fill="#e9dfc4" />
          {frames.map((f, i) => {
            const x = i * COL + COL / 2
            const inMsg = i >= LEADER && i < LEADER + msg.length
            return (
              <g key={i} onPointerEnter={() => setAt(inMsg ? i - LEADER : null)}>
                <rect x={i * COL} y={4} width={COL} height={112} fill={inMsg && at === i - LEADER ? 'rgba(255,216,43,0.45)' : 'transparent'} />
                {/* The small feed hole runs between holes 2 and 3 on every frame. */}
                <circle cx={x} cy={51} r={2} fill="#0a0a0a" opacity={0.8} />
                {f &&
                  [...f.bits].map((b: string, k: number) =>
                    b === '1' ? <circle key={k} cx={x} cy={HOLES[k]} r={5} fill="#0a0a0a" /> : null
                  )}
              </g>
            )
          })}
        </svg>
      </div>
      <p className="mt-3 min-h-6 font-pixel text-[13px] tracking-[0.2em] text-flag" aria-live="polite">
        {readout || ' '}
      </p>
      <details className="mt-4 rounded-lg border border-white/10 p-4">
        <summary className="cursor-pointer font-pixel text-[12px] text-ash hover:text-white">{labels.chart}</summary>
        <ul className="mt-4 grid grid-cols-4 gap-x-6 gap-y-2 font-pixel text-[12px] text-dust sm:grid-cols-6" dir="ltr">
          {Object.entries(LTRS).map(([l, b]) => (
            <li key={l} className="flex items-center gap-2">
              <span className="w-3 text-white">{l === ' ' ? '␣' : l}</span>
              <span className="tracking-[0.15em]">{b.replace(/1/g, '●').replace(/0/g, '·')}</span>
            </li>
          ))}
          <li className="col-span-full mt-2 text-ash">11011 = FIGS (Q=1 W=2 E=3 R=4 T=5 Y=6 U=7 I=8 O=9 P=0 M=. C=:) and 11111 = LTRS</li>
        </ul>
      </details>
      <figcaption className="mt-5 max-w-xl text-sm text-dust">{labels.caption}</figcaption>
    </figure>
  )
}
