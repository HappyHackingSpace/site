'use client'

import { FOX_EVENT } from '@/components/fox/night-scene'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useLive } from '@/components/live/live'
import { flags, markSolved, sha256, solved } from '@/lib/ctf'

export type TerminalData = {
  events: { title: string; when: string; place: string; href: string }[]
  tools: { name: string; meaning?: string; summary: string; repo: string; install?: string }[]
  rules: { number: number; title: string; body: string }[]
  join: string
  github: string
  eventCount: number
  mergeCount: number
}

type Line = { kind: 'in' | 'out' | 'err'; text: string; href?: string }

const FORTUNES = [
  ['Talk is cheap. Show me the code.', 'Linus Torvalds, 2000'],
  ['Release early. Release often.', 'Eric S. Raymond, The Cathedral and the Bazaar'],
  ['Given enough eyeballs, all bugs are shallow.', "Linus's Law, as named by Eric S. Raymond"],
  ['The best way to predict the future is to invent it.', 'Alan Kay'],
  ['Simplicity is prerequisite for reliability.', 'Edsger W. Dijkstra'],
  ['Premature optimization is the root of all evil.', 'Donald Knuth'],
  ['This is the procedure.', 'how Babylonian clay tablets end their algorithms, ~1800 BC'],
  ['My crime is that of curiosity.', 'The Mentor, Phrack #7, 1986'],
  ['Zo relaxen und watschen der blinkenlichten.', 'computer room sign, early 1960s'],
  ['May you have happy hacking.', 'Richard Stallman, on the farewell he coined']
]

const PAGES: Record<string, string> = {
  events: '/events',
  projects: '/projects',
  people: '/team',
  team: '/team',
  rules: '/rules',
  about: '/about',
  culture: '/culture',
  visit: '/visit',
  brand: '/brand',
  hackathons: '/hackathons',
  workshops: '/workshops',
  amas: '/amas',
  live: '/live',
  blog: '/blog',
  philosophy: '/philosophy',
  conduct: '/conduct',
  support: '/support',
  contact: '/contact',
  stickers: '/stickers',
  security: '/security',
  home: '/'
}

const COMMANDS = ['help', 'next', 'tools', 'man', 'rules', 'log', 'ls', 'join', 'open', 'whoami', 'finger', 'date', 'ctf', 'submit', 'mcp', 'grep', 'issues', 'fortune', 'glider', 'jazari', 'door', 'fox', 'stats', 'clear', 'exit']

export function Terminal({ data }: { data: TerminalData }) {
  const [open, setOpen] = useState(false)
  const [lines, setLines] = useState<Line[]>([])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const input = useRef<HTMLInputElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const live = useLive().data
  const door = live?.door

  const print = (...out: Line[]) => setLines(l => [...l, ...out])
  const out = (text: string, href?: string): Line => ({ kind: 'out', text, href })

  const run = useCallback(
    (raw: string) => {
      const [cmd = '', ...args] = raw.trim().split(/\s+/)
      const arg = args.join(' ').toLowerCase()
      print({ kind: 'in', text: raw })
      switch (cmd.toLowerCase()) {
        case '':
          return
        case 'help':
          return print(
            out('next              what is on this week'),
            out('tools             the tools we build, with `man <tool>` for one'),
            out('rules [n]         the three rules, or open poster n'),
            out('log               what people are doing on GitHub, live'),
            out('ls /              every page; `open <page>` to go'),
            out('grep <words>      search events, posts, projects and people'),
            out('issues            open work anyone can pick up'),
            out('join              get in'),
            out('stats             numbers, live'),
            out('fortune           a line from the people who came before'),
            out('glider            the hacker emblem'),
            out('jazari            who programmed machines here first'),
            out('ctf               three flags are hidden in this site'),
            out('mcp               connect your AI agent to this site'),
            out('finger <login>    light up one person\'s gliders in the tower'),
            out('fox               find the fox at the gate'),
            out('date, door, whoami, clear, exit')
          )
        case 'next':
        case 'events':
          return print(...data.events.slice(0, 6).map(e => out(`${e.when.padEnd(18)}${e.title}, ${e.place}`, e.href)))
        case 'ls':
        case 'tools':
          if (cmd.toLowerCase() === 'ls' && (arg === '/' || arg === '~'))
            return print(...Object.entries(PAGES).map(([name, href]) => out(`${name.padEnd(18)}${href}`, href)))
          return print(
            ...data.tools.map(t => out(`${t.name.padEnd(18)}${t.meaning ? `(${t.meaning}) ` : ''}${t.summary}`, `/projects/${t.repo.split('/').pop()}`))
          )
        case 'log':
          if (!live?.activity.length) return print(out('No activity has loaded yet. Try again in a moment.'))
          return print(
            ...live.activity.slice(0, 10).map(a => out(`${a.who.padEnd(18)}${a.what} ${a.repo}${a.detail ? `: ${a.detail}` : ''}`, `/projects/${a.repo}`))
          )
        case 'man': {
          const t = data.tools.find(t => t.name.toLowerCase() === arg || t.repo.toLowerCase().endsWith(`/${arg}`))
          if (!t) return print({ kind: 'err', text: arg ? `No manual entry for ${arg}. Try \`tools\`.` : 'What manual page do you want? Try `man vt`.' })
          return print(
            out(`${t.name.toUpperCase()}(1)`),
            out(''),
            out(`NAME      ${t.name}${t.meaning ? `, Kurdish for "${t.meaning}"` : ''}`),
            out(`ABOUT     ${t.summary}`),
            ...(t.install ? [out(`INSTALL   ${t.install}`)] : []),
            out(`SOURCE    ${t.repo}`, t.repo)
          )
        }
        case 'rules':
          if (/^[123]$/.test(arg)) {
            setOpen(false)
            router.push(`/rules/${arg}`)
            return
          }
          return print(...data.rules.flatMap(r => [out(`#${r.number} ${r.title}`), out(`   ${r.body}`)]))
        case 'join':
          print(out(`Opening ${data.join}`, data.join))
          window.open(data.join, '_blank', 'noopener')
          return
        case 'cd':
        case 'open': {
          const href = PAGES[arg.replace(/^\/|\/$/g, '')]
          if (!href) return print({ kind: 'err', text: `No such page: ${arg || '(none)'}. Try ${Object.keys(PAGES).join(', ')}.` })
          setOpen(false)
          router.push(href)
          return
        }
        case 'date': {
          const t = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', dateStyle: 'full', timeStyle: 'medium' }).format(Date.now())
          const [h, m, sec] = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
            .format(Date.now())
            .split(':')
          return print(out(`${t}, Diyarbakır`), out(`${h};${m};${sec} in base 60, as written in Babylon. See it in clay:`, '/culture#procedure'))
        }
        case 'grep':
        case 'search': {
          if (arg.length < 2) return print({ kind: 'err', text: 'Usage: grep <words>, for example `grep git workshop`.' })
          void fetch(`/api/search?q=${encodeURIComponent(arg)}`)
            .then(r => r.json())
            .then(({ hits }: { hits: { kind: string; title: string; detail: string; href: string }[] }) =>
              hits.length
                ? print(...hits.map(h => out(`${h.kind.padEnd(9)}${h.title}${h.detail ? `, ${h.detail}` : ''}`, h.href)))
                : print(out(`Nothing matches "${arg}".`))
            )
            .catch(() => print({ kind: 'err', text: 'Search is unavailable right now.' }))
          return
        }
        case 'issues':
        case 'todo': {
          void fetch('/api/issues')
            .then(r => r.json())
            .then(({ total, items }: { total: number; items: { repo: string; number: number; title: string; url: string }[] }) =>
              print(
                out(`${total} open issues nobody has claimed. Newest newcomer-friendly first:`),
                ...items.map(i => out(`  ${`${i.repo}#${i.number}`.padEnd(22)}${i.title}`, i.url)),
                out('Comment that you are on it, then open a pull request. That is rule #2.')
              )
            )
            .catch(() => print({ kind: 'err', text: 'GitHub is not answering right now.' }))
          return
        }
        case 'mcp':
          return print(out('Connect your agent to this site:'), out(`  claude mcp add --transport http hhs ${location.origin}/mcp`), out('Then ask it what is on this week.'))
        case 'ctf': {
          const done = solved()
          return print(
            out(`Three flags are hidden in this website. Format: HHS{...}. Found ${done.length} of ${flags.length}.`),
            ...flags.map((f, i) => out(`${done.includes(i) ? '[x]' : '[ ]'} ${f.hint}`)),
            out('Submit one with `submit HHS{...}`. Found all three? Show this at a meetup.')
          )
        }
        case 'submit': {
          const flag = args.join(' ').trim()
          if (!flag) return print({ kind: 'err', text: 'Usage: submit HHS{...}' })
          if (!globalThis.crypto?.subtle) return print({ kind: 'err', text: 'Flags can only be checked over HTTPS.' })
          void sha256(flag).then(h => {
            const i = flags.findIndex(f => f.hash === h)
            if (i < 0) return print({ kind: 'err', text: 'Not a flag. Keep hacking.' })
            markSolved(i)
            const n = solved().length
            print(out(n === flags.length ? `Correct. That is all ${n}. Come show us at a meetup: you have earned a sticker.` : `Correct. ${n} of ${flags.length} found.`))
          })
          return
        }
        case 'finger': {
          const login = args[0]?.replace(/^@/, '')
          if (!login || !/^[a-z\d-]{1,39}$/i.test(login)) return print({ kind: 'err', text: 'usage: finger <github login>' })
          print(out(`Lighting up ${login}'s gliders in the tower.`))
          setOpen(false)
          router.push(`/?who=${encodeURIComponent(login)}`)
          return
        }
        case 'whoami':
          return print(out('guest. Run `join` to change that.'))
        case 'stats':
          return print(
            out(`${data.eventCount} events since 2022`),
            out(`${data.mergeCount} pull requests merged by people`),
            out(`${data.tools.length} open-source tools`, '/projects'),
            ...(live ? [out(`${live.stars} stars across our repositories, live`)] : [])
          )
        case 'fortune': {
          const [q, who] = FORTUNES[Math.floor(Math.random() * FORTUNES.length)]
          return print(out(`"${q}"`), out(`    ${who}`))
        }
        case 'glider':
          return print(
            out(' . o .'),
            out(' . . o'),
            out(' o o o'),
            out(''),
            out('The glider from Conway’s Game of Life, proposed as the hacker emblem in 2003.'),
            out('It moves one cell diagonally every four generations. Draw on the home page grid to make your own.'),
            out('/culture#emblem: the story, and a board to play with', '/culture#emblem')
          )
        case 'jazari':
          return print(
            out('Ismail al-Jazari served the Artuqid court of Diyar Bakr. His Book of Knowledge of'),
            out('Ingenious Mechanical Devices was completed in Amid, today’s Diyarbakır, in 1206.'),
            out('It explains how to build 50 machines. One, a musical automaton, played whatever'),
            out('rhythm you set with pegs on a drum: arguably one of the first programmable machines.'),
            out('Open source, 820 years ago, in this city.'),
            out('/culture#jazari', '/culture#jazari')
          )
        case 'door':
          return print(
            out(
              !door || door.state === 'unknown'
                ? 'No signal from the door lock right now.'
                : door.stale
                  ? `The lock last reported ${door.state}${door.since ? ` on ${new Date(door.since).toLocaleDateString('en-GB')}` : ''}. Nothing newer since.`
                  : door.state === 'open'
                    ? 'The door is unlocked: someone is in the space. Come by.'
                    : 'The door is locked. Nobody is in right now.',
              '/spaceapi.json'
            )
          )
        case 'fox':
          print(out('The fox lives at the gate of the old city, at the bottom of every page.'))
          setOpen(false)
          window.dispatchEvent(new Event(FOX_EVENT))
          return
        case 'sudo':
          return print({ kind: 'err', text: 'Rule #2 says just do it. Not like that, though.' })
        case 'clear':
          return setLines([])
        case 'exit':
          return setOpen(false)
        default:
          return print({ kind: 'err', text: `${cmd}: command not found. Type \`help\`.` })
      }
    },
    [data, router, door, live]
  )

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest('input, textarea, [contenteditable]')
      if ((e.key === 'k' && (e.metaKey || e.ctrlKey)) || (e.key === '/' && !typing)) {
        e.preventDefault()
        setOpen(true)
      }
    }
    const onOpen = (e: Event) => {
      setOpen(true)
      const cmd = (e as CustomEvent<string>).detail
      if (cmd) setTimeout(() => run(cmd), 0)
    }
    addEventListener('keydown', onKey)
    addEventListener('hhs:terminal', onOpen)
    return () => {
      removeEventListener('keydown', onKey)
      removeEventListener('hhs:terminal', onOpen)
    }
  }, [run])

  useEffect(() => {
    if (open) input.current?.focus()
  }, [open])

  useEffect(() => {
    scroller.current?.scrollTo({ top: scroller.current.scrollHeight })
  }, [lines])

  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-4 pt-[12vh] backdrop-blur-sm" onClick={() => setOpen(false)}>
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Terminal"
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-lg border border-white/15 bg-panel font-pixel text-[13px] leading-[1.65] text-mortar shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] text-ash">
          <span>guest@hhs: ~</span>
          <span>esc to close</span>
        </div>
        <div ref={scroller} className="max-h-[50vh] overflow-y-auto px-4 py-3" aria-live="polite">
          <p className="text-flag">Happy Hacking Space, Amid. Type `help`.</p>
          {lines.map((l, i) => (
            <p key={i} className={`whitespace-pre-wrap ${l.kind === 'in' ? 'mt-2 text-white' : l.kind === 'err' ? 'text-stop' : 'text-dust'}`}>
              {l.kind === 'in' && <span className="text-flag">$ </span>}
              {l.href ? (
                <a href={l.href} className="hover:text-flag hover:underline">{l.text}</a>
              ) : (
                l.text
              )}
            </p>
          ))}
        </div>
        <form
          className="flex items-center gap-2 border-t border-white/10 px-4 py-3"
          onSubmit={e => {
            e.preventDefault()
            if (value.trim()) setHistory(h => [value, ...h])
            setCursor(-1)
            run(value)
            setValue('')
          }}
        >
          <label htmlFor="hhs-term" className="text-flag">$</label>
          <input
            id="hhs-term"
            ref={input}
            value={value}
            autoComplete="off"
            spellCheck={false}
            onChange={e => setValue(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Escape') setOpen(false)
              if (e.key === 'ArrowUp' && history.length) {
                e.preventDefault()
                const c = Math.min(cursor + 1, history.length - 1)
                setCursor(c)
                setValue(history[c])
              }
              if (e.key === 'ArrowDown') {
                e.preventDefault()
                const c = cursor - 1
                setCursor(c)
                setValue(c >= 0 ? history[c] : '')
              }
              if (e.key === 'Tab') {
                e.preventDefault()
                const match = COMMANDS.find(c => c.startsWith(value.trim().toLowerCase()))
                if (match) setValue(`${match} `)
              }
            }}
            className="flex-1 bg-transparent text-white caret-flag outline-none"
            placeholder="help"
          />
        </form>
      </div>
    </div>
  )
}

/** A button anywhere on the page that opens the terminal, optionally running a command. */
export function TerminalButton({ command, children, className }: { command?: string; children: React.ReactNode; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => dispatchEvent(new CustomEvent('hhs:terminal', { detail: command }))}>
      {children}
    </button>
  )
}
