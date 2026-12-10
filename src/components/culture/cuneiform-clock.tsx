'use client'

import { useLive } from '@/components/live/live'

const TZ = 'Europe/Istanbul'

// A vertical wedge (one) and a corner wedge (ten), as pressed into clay.
function One({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path d="M0 0H12L6 9Z" />
      <rect x="5" y="7" width="2" height="19" />
    </g>
  )
}
function Ten({ x, y }: { x: number; y: number }) {
  return <path transform={`translate(${x} ${y})`} d="M15 0L0 9L15 18L10 9Z" />
}

/** One base-60 digit: tens as corner wedges in a column, ones in rows of three. */
function Digit({ n }: { n: number }) {
  const tens = Math.floor(n / 10)
  const ones = n % 10
  const tenCols = Math.ceil(tens / 3)
  const oneCols = Math.min(3, ones)
  const width = Math.max(14, tenCols * 18 + (tens && ones ? 6 : 0) + oneCols * 14)
  const onesX = tenCols * 18 + (tens && ones ? 6 : 0)
  return (
    <svg viewBox={`-2 -2 ${width + 4} 90`} className="h-32 w-auto fill-flag" aria-hidden>
      {n === 0 && <circle cx={width / 2} cy={42} r={2} className="fill-shade" />}
      {Array.from({ length: tens }, (_, i) => (
        <Ten key={`t${i}`} x={Math.floor(i / 3) * 18} y={(i % 3) * 22 + 10} />
      ))}
      {Array.from({ length: ones }, (_, i) => (
        <One key={`o${i}`} x={onesX + (i % 3) * 14} y={Math.floor(i / 3) * 29} />
      ))}
    </svg>
  )
}

/** Diyarbakır's current time in Babylonian sexagesimal numerals, ticking. */
export function CuneiformClock() {
  const { now } = useLive()
  if (!now) return <div className="h-48" />
  const [h, m, s] = new Intl.DateTimeFormat('en-GB', { timeZone: TZ, hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
    .format(now)
    .split(':')
    .map(Number)
  return (
    <figure className="rounded-xl border border-white/10 bg-void p-6">
      <div className="flex flex-wrap items-start gap-x-12 gap-y-6" role="img" aria-label={`${h} hours, ${m} minutes, ${s} seconds in base 60`}>
        {[h, m, s].map((n, i) => (
          <div key={i} className="flex flex-col items-start gap-3">
            <Digit n={n} />
            <span className="font-pixel text-[12px] tabular-nums text-ash">{String(n).padStart(2, '0')}</span>
          </div>
        ))}
      </div>
      <figcaption className="mt-6 max-w-md text-sm text-dust">
        The time in Diyarbakır right now, hours, minutes and seconds, written the way a Babylonian scribe wrote numbers. A zero is an empty
        space: their placeholder sign came later.
      </figcaption>
    </figure>
  )
}
