'use client'

import { useEffect, useRef, useState } from 'react'

type Labels = { dial: string; hangup: string; mute: string; caption: string; prompt: string }
type Data = { city: string; count: number; year: string; events: { date: string; title: string }[]; rules: { n: number; title: string }[]; join: string }

// A short, synthesised dial-up: DTMF digits, the answer tone, then the screech of the two modems agreeing.
function handshake() {
  const ac = new AudioContext()
  const out = ac.createGain()
  out.gain.value = 0.08
  out.connect(ac.destination)
  const tone = (f: number, at: number, len: number) => {
    const o = ac.createOscillator()
    o.frequency.value = f
    o.connect(out)
    o.start(ac.currentTime + at)
    o.stop(ac.currentTime + at + len)
  }
  const dtmf: [number, number][] = [[697, 1209], [770, 1336], [852, 1477], [941, 1336], [697, 1336], [770, 1209]]
  dtmf.forEach(([a, b], i) => {
    tone(a, i * 0.14, 0.1)
    tone(b, i * 0.14, 0.1)
  })
  tone(2100, 1.1, 0.9)
  for (let i = 0; i < 14; i++) tone(980 + ((i * 523) % 1400), 2.1 + i * 0.1, 0.09)
  const noise = ac.createBuffer(1, ac.sampleRate * 1.1, ac.sampleRate)
  const ch = noise.getChannelData(0)
  for (let i = 0; i < ch.length; i++) ch[i] = (Math.random() * 2 - 1) * 0.5
  const src = ac.createBufferSource()
  src.buffer = noise
  src.connect(out)
  src.start(ac.currentTime + 3.5)
  setTimeout(() => ac.close(), 5200)
}

const pad = (s: string, n: number) => (s.length > n ? s.slice(0, n - 1) + '~' : s.padEnd(n))

/** HHS as a 1984 bulletin board you dial into. Type HELP. */
export function Bbs({ data, labels }: { data: Data; labels: Labels }) {
  const [lines, setLines] = useState<string[]>([])
  const [online, setOnline] = useState(false)
  const [sound, setSound] = useState(true)
  const [input, setInput] = useState('')
  const screen = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLInputElement>(null)
  const timers = useRef<number[]>([])

  useEffect(() => {
    screen.current?.scrollTo({ top: screen.current.scrollHeight })
  }, [lines])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const print = (out: string[], gap = 40) =>
    out.forEach((l, i) => timers.current.push(window.setTimeout(() => setLines(ls => [...ls, l]), i * gap)))

  const dial = () => {
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches
    if (sound) handshake()
    setLines(['ATDT HHS', ''])
    setOnline(true)
    timers.current.push(
      window.setTimeout(
        () => {
          print(['CONNECT 1200', '', '  +----------------------------------+', '  |   HAPPY HACKING SPACE  B B S     |', `  |   node 1 of 1, ${pad(data.city, 18)}|`, '  +----------------------------------+', '', `  ${data.count} meetings logged since ${data.year}.`, '  Type HELP for commands.', ''])
          field.current?.focus()
        },
        still || !sound ? 300 : 4600
      )
    )
  }

  const hangup = () => {
    timers.current.forEach(clearTimeout)
    setLines(ls => [...ls, 'NO CARRIER'])
    setOnline(false)
  }

  const run = (raw: string) => {
    const cmd = raw.trim().toLowerCase()
    setLines(ls => [...ls, `${labels.prompt} ${raw}`])
    if (!cmd) return
    const say: Record<string, string[]> = {
      help: ['  EVENTS   next meetings', '  RULES    house rules', '  JOIN     how to join', '  WHO      who is online', '  BYE      hang up'],
      events: data.events.length ? data.events.map(e => `  ${pad(e.date, 13)} ${e.title.toUpperCase()}`) : ['  Nothing posted yet. Check back.'],
      rules: data.rules.map(r => `  ${r.n}. ${r.title.toUpperCase()}`),
      join: ['  No dues, no application.', `  ${data.join}`],
      who: ['  guest      (you)', '  sysop      away, soldering'],
    }
    if (cmd === 'bye' || cmd === 'logoff') return hangup()
    // Not in HELP on purpose: every BBS had a sysop, and curious callers paged them.
    if (cmd === 'sysop') {
      print(['  Paging sysop...'])
      void fetch('/api/ctf/sysop')
        .then(r => (r.ok ? r.text() : Promise.reject()))
        .then(note => print(['  The sysop is out, but left a note for whoever asked:', `  ${note}`, '']))
        .catch(() => print(['  No answer. Try again later.', '']))
      return
    }
    print([...(say[cmd] ?? [`  Unknown command: ${cmd.toUpperCase()}. Type HELP.`]), ''])
  }

  return (
    <figure>
      <div className="overflow-hidden rounded-xl border border-[#1f3d24] bg-[#030803] shadow-[0_0_60px_rgba(60,255,110,0.08)_inset]">
        <div
          ref={screen}
          onClick={() => field.current?.focus()}
          dir="ltr"
          className="relative h-80 overflow-y-auto p-5 font-pixel text-[13px] leading-[1.55] text-[#7dff97] [text-shadow:0_0_6px_rgba(80,255,120,0.55)]"
        >
          <div aria-hidden className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.28)_0_1px,transparent_1px_3px)]" />
          {!online && lines.length === 0 && <p className="text-[#3f8a4c]">{labels.caption}</p>}
          <pre className="whitespace-pre-wrap" aria-live="polite">
            {lines.join('\n')}
          </pre>
          {online && (
            <form
              onSubmit={e => {
                e.preventDefault()
                run(input)
                setInput('')
              }}
              className="flex gap-2"
            >
              <label htmlFor="bbs-in">{labels.prompt}</label>
              <input
                id="bbs-in"
                ref={field}
                value={input}
                onChange={e => setInput(e.target.value)}
                autoComplete="off"
                spellCheck={false}
                className="min-w-0 flex-1 bg-transparent text-[#b4ffc2] caret-[#7dff97] outline-none"
              />
            </form>
          )}
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={online ? hangup : dial}
          className="rounded-lg border border-[#3f8a4c] px-4 py-2 font-pixel text-[12px] text-[#7dff97] hover:bg-[#7dff97] hover:text-black"
        >
          {online ? labels.hangup : labels.dial}
        </button>
        <label className="flex items-center gap-2 font-pixel text-[12px] text-ash">
          <input type="checkbox" checked={!sound} onChange={e => setSound(!e.target.checked)} className="accent-flag" />
          {labels.mute}
        </label>
      </div>
    </figure>
  )
}
