'use client'

import { useEffect, useRef, useState } from 'react'

const STEPS = 16
const STEP_MS = 150
// The musical boat's band: two drummers, a harpist and a flautist.
const VOICES = ['drum', 'drum', 'harp', 'flute'] as const
const LABELS = ['low drum', 'high drum', 'harp', 'flute']
const START: number[][] = [
  [0, 6, 10],
  [4, 12, 14],
  [0, 3, 7, 10, 14],
  [2, 8]
]

function strike(ctx: AudioContext, voice: number) {
  const t = ctx.currentTime
  const gain = ctx.createGain()
  gain.connect(ctx.destination)
  const osc = ctx.createOscillator()
  osc.connect(gain)
  if (voice === 0 || voice === 1) {
    osc.type = voice === 0 ? 'sine' : 'triangle'
    const [from, to] = voice === 0 ? [120, 48] : [260, 140]
    osc.frequency.setValueAtTime(from, t)
    osc.frequency.exponentialRampToValueAtTime(to, t + 0.18)
    gain.gain.setValueAtTime(0.5, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + (voice === 0 ? 0.35 : 0.16))
  } else if (voice === 2) {
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(392, t)
    gain.gain.setValueAtTime(0.28, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.7)
  } else {
    osc.type = 'sine'
    osc.frequency.setValueAtTime(587, t)
    const vib = ctx.createOscillator()
    const depth = ctx.createGain()
    vib.frequency.value = 5.5
    depth.gain.value = 6
    vib.connect(depth).connect(osc.frequency)
    vib.start(t)
    vib.stop(t + 0.45)
    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.exponentialRampToValueAtTime(0.18, t + 0.06)
    gain.gain.exponentialRampToValueAtTime(0.001, t + 0.45)
  }
  osc.start(t)
  osc.stop(t + 0.8)
}

/**
 * Al-Jazari's peg drum: pegs on a turning cylinder lift levers that play the
 * musicians. Move a peg and the machine plays something else.
 */
export function PegDrum() {
  const [pegs, setPegs] = useState(() => START.map(row => Array.from({ length: STEPS }, (_, i) => row.includes(i))))
  const [playing, setPlaying] = useState(false)
  const [step, setStep] = useState(0)
  const [angle, setAngle] = useState(0)
  const audio = useRef<AudioContext | null>(null)
  // The audio loop reads the latest pegs without restarting on every edit.
  const pegsRef = useRef(pegs)
  useEffect(() => {
    pegsRef.current = pegs
  }, [pegs])

  useEffect(() => {
    if (!playing) return
    let s = 0
    let raf = 0
    const start = performance.now()
    const tick = (now: number) => {
      const progress = (now - start) / STEP_MS
      const current = Math.floor(progress) % STEPS
      if (current !== s) {
        s = current
        setStep(current)
        pegsRef.current.forEach((row, v) => row[current] && audio.current && strike(audio.current, v))
      }
      setAngle(progress % STEPS)
      raf = requestAnimationFrame(tick)
    }
    pegsRef.current.forEach((row, v) => row[0] && audio.current && strike(audio.current, v))
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing])

  const toggle = (v: number, s: number) =>
    setPegs(p => p.map((row, i) => (i === v ? row.map((on, j) => (j === s ? !on : on)) : row)))

  const play = () => {
    audio.current ??= new AudioContext()
    void audio.current.resume()
    setPlaying(p => !p)
  }

  // Side view of the drum: steps run around the circumference, voices along the axle.
  const W = 560, H = 230, cy = 128, R = 78
  const x0 = 70, dx = (W - 140) / (VOICES.length - 1)
  const pegViews = pegs.flatMap((row, v) =>
    row.map((on, s) => {
      return { on, v, s, theta: ((s - angle) / STEPS) * Math.PI * 2 }
    })
  )

  return (
    <div>
      <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-label="A rotating peg drum lifting four levers">
        <defs>
          <linearGradient id="barrel" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#ffffff" stopOpacity="0.02" />
            <stop offset="0.5" stopColor="#ffffff" stopOpacity="0.09" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <rect x={x0 - 40} y={cy - R} width={W - 2 * x0 + 80} height={R * 2} rx="6" fill="url(#barrel)" stroke="#ffffff" strokeOpacity="0.25" />
        <ellipse cx={x0 - 40} cy={cy} rx="14" ry={R} fill="#0a0a0b" stroke="#ffffff" strokeOpacity="0.25" />
        <ellipse cx={W - x0 + 40} cy={cy} rx="14" ry={R} fill="none" stroke="#ffffff" strokeOpacity="0.25" />
        <line x1="6" y1={cy} x2={x0 - 54} y2={cy} stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" />
        <line x1={W - x0 + 54} y1={cy} x2={W - 6} y2={cy} stroke="#ffffff" strokeOpacity="0.35" strokeWidth="3" />
        {Array.from({ length: STEPS }, (_, s) => {
          const theta = ((s - angle) / STEPS) * Math.PI * 2
          if (Math.sin(theta) < 0) return null
          const y = cy - R * Math.cos(theta)
          return <line key={s} x1={x0 - 40} x2={W - x0 + 40} y1={y} y2={y} stroke="#ffffff" strokeOpacity={0.05 + Math.sin(theta) * 0.08} />
        })}
        {pegViews.map(p => {
          const vis = Math.sin(p.theta)
          if (!p.on || vis < 0) return null
          const y = cy - R * Math.cos(p.theta)
          const h = 4 + vis * 9
          return <rect key={`${p.v}-${p.s}`} x={x0 + p.v * dx - 7} y={y - h / 2} width="14" height={h} rx="2" fill="#ffd82b" opacity={0.35 + vis * 0.65} />
        })}
        {VOICES.map((_, v) => {
          const struck = playing && pegs[v][step]
          const x = x0 + v * dx
          return (
            <g key={v} style={{ transform: `translateY(${struck ? -9 : 0}px)`, transition: 'transform 90ms ease-out' }}>
              <line x1={x} y1={cy - R - 4} x2={x} y2="18" stroke={struck ? '#ffd82b' : '#ffffff'} strokeOpacity={struck ? 1 : 0.5} strokeWidth="2" />
              <circle cx={x} cy="14" r="5" fill={struck ? '#ffd82b' : 'none'} stroke={struck ? '#ffd82b' : '#ffffff'} strokeOpacity={struck ? 1 : 0.5} />
            </g>
          )
        })}
        {LABELS.map((l, v) => (
          <text key={l} x={x0 + v * dx} y={H - 6} textAnchor="middle" className="fill-[#7d7a74] font-pixel text-[11px]">
            {l}
          </text>
        ))}
      </svg>

      <div className="mt-6 grid gap-1.5" role="group" aria-label="Pegs: four voices by sixteen steps">
        {pegs.map((row, v) => (
          <div key={v} className="flex items-center gap-1.5">
            <span className="w-20 shrink-0 font-pixel text-[11px] text-[#7d7a74]">{LABELS[v]}</span>
            {row.map((on, s) => (
              <button
                key={s}
                type="button"
                aria-pressed={on}
                aria-label={`${LABELS[v]}, step ${s + 1}`}
                onClick={() => toggle(v, s)}
                className={`h-6 flex-1 rounded-[3px] border transition-colors ${
                  on ? 'border-flag bg-flag' : 'border-white/15 hover:border-white/40'
                } ${playing && s === step ? 'ring-1 ring-white/70 ring-offset-1 ring-offset-[#0a0a0b]' : ''} ${s % 4 === 0 ? 'ml-1' : ''}`}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button type="button" onClick={play} className="rounded-full bg-flag px-5 py-2.5 font-medium text-[#0a0a0b] hover:bg-white">
          {playing ? 'Stop the drum' : 'Turn the drum'}
        </button>
        <button type="button" onClick={() => setPegs(VOICES.map(() => Array(STEPS).fill(false)))} className="text-sm text-[#a9a59d] underline decoration-white/20 underline-offset-4 hover:text-white">
          Pull every peg
        </button>
        <span className="font-pixel text-[11px] text-[#7d7a74]">sound plays only after you press</span>
      </div>
    </div>
  )
}
