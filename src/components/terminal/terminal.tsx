'use client'

import { FOX_EVENT } from '@/components/fox/night-scene'
import { chooseTheme, currentTheme, toggleSnow } from '@/components/snow'
import { namedTheme } from '@/lib/season'
import { useCallback, useEffect, useRef, useState } from 'react'
import { useI18n, useRouter } from '@/i18n/client'
import { intlOf } from '@/i18n/locales'
import { fmt } from '@/i18n/rich'
import { useLive } from '@/components/live/live'
import { checkFlag, flags, markSolved, solved } from '@/lib/ctf'

export type TerminalData = {
  events: { title: string; when: string; place: string; href: string }[]
  tools: { name: string; meaning?: string; summary: string; repo: string; install?: string }[]
  // Every other public repo, so `man` works for any project the site lists.
  repos: { name: string; summary: string; repo: string }[]
  rules: { number: number; title: string; body: string }[]
  join: string
  github: string
  eventCount: number
  mergeCount: number
}

type Line = { kind: 'in' | 'out' | 'err' | 'wait'; text: string; href?: string; slot?: number }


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

// Command syntax shown by `help`, keyed by its description in the dictionary.
const HELP = [
  ['next', 'next'],
  ['tools', 'tools'],
  ['rules [n]', 'rules'],
  ['log', 'log'],
  ['ls /', 'ls'],
  ['grep <words>', 'grep'],
  ['issues', 'issues'],
  ['join', 'join'],
  ['stats', 'stats'],
  ['fortune', 'fortune'],
  ['glider', 'glider'],
  ['jazari', 'jazari'],
  ['ctf', 'ctf'],
  ['mcp', 'mcp'],
  ['finger <login>', 'finger'],
  ['fox', 'fox'],
  ['snow', 'snow'],
  ['theme [name]', 'theme']
] as const

const COMMANDS = ['help', 'next', 'tools', 'man', 'rules', 'log', 'ls', 'join', 'open', 'whoami', 'finger', 'date', 'ctf', 'submit', 'mcp', 'grep', 'issues', 'fortune', 'glider', 'jazari', 'door', 'fox', 'snow', 'theme', 'stats', 'clear', 'exit']

export function Terminal({ data }: { data: TerminalData }) {
  const [open, setOpen] = useState(false)
  const [lines, setLines] = useState<Line[]>([])
  const [value, setValue] = useState('')
  const [history, setHistory] = useState<string[]>([])
  const [cursor, setCursor] = useState(-1)
  const input = useRef<HTMLInputElement>(null)
  const scroller = useRef<HTMLDivElement>(null)
  const router = useRouter()
  const { t: { terminal: tt, live: lt, misc }, lang, city } = useI18n()
  const live = useLive().data
  const door = live?.door

  const print = (...out: Line[]) => setLines(l => [...l, ...out])
  // A slow command keeps its place: a waiting line goes in now and its output
  // replaces it later, so results never land under a command typed after it.
  const slots = useRef(0)
  const later = useCallback(() => {
    const slot = ++slots.current
    setLines(l => [...l, { kind: 'wait', text: '...', slot }])
    return (...out: Line[]) => setLines(l => l.flatMap(x => (x.slot === slot ? out : [x])))
  }, [])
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
            ...HELP.map(([syntax, key]) => out(`${syntax.padEnd(18)}${tt.help[key]}`)),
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
          if (!live?.activity.length) return print(out(tt.log.empty))
          return print(
            ...live.activity.slice(0, 10).map(a => out(`${lt.line.replace('<who/>', a.who.padEnd(18)).replace('<what/>', lt.activity[a.what]).replace('<repo/>', a.repo)}${a.detail ? `: ${a.detail}` : ''}`, `/projects/${a.repo}`))
          )
        case 'man': {
          const pages: TerminalData['tools'] = [...data.tools, ...data.repos]
          const t = pages.find(t => t.name.toLowerCase() === arg || t.repo.toLowerCase().endsWith(`/${arg}`))
          if (!t) return print({ kind: 'err', text: arg ? fmt(tt.man.missing, { name: arg }) : tt.man.ask })
          return print(
            out(`${t.name.toUpperCase()}(1)`),
            out(''),
            out(`${tt.man.name.padEnd(10)}${t.name}${t.meaning ? fmt(tt.man.meaning, { meaning: t.meaning }) : ''}`),
            ...(t.summary ? [out(`${tt.man.about.padEnd(10)}${t.summary}`)] : []),
            ...(t.install ? [out(`${tt.man.install.padEnd(10)}${t.install}`)] : []),
            out(`${tt.man.source.padEnd(10)}${t.repo}`, t.repo)
          )
        }
        case 'rules': {
          const numbers = data.rules.map(r => r.number).sort((a, b) => a - b)
          if (numbers.map(String).includes(arg)) {
            setOpen(false)
            router.push(`/rules/${arg}`)
            return
          }
          if (arg) return print({ kind: 'err', text: fmt(tt.rules.missing, { n: arg, first: numbers[0], last: numbers[numbers.length - 1] }) })
          return print(...data.rules.flatMap(r => [out(`#${r.number} ${r.title}`), out(`   ${r.body}`)]))
        }
        case 'join':
          print(out(fmt(tt.join.opening, { url: data.join }), data.join))
          window.open(data.join, '_blank', 'noopener')
          return
        case 'cd':
        case 'open': {
          const href = PAGES[arg.replace(/^\/|\/$/g, '')]
          if (!href) return print({ kind: 'err', text: fmt(tt.open.missing, { page: arg || tt.open.none, pages: Object.keys(PAGES).join(', ') }) })
          setOpen(false)
          router.push(href)
          return
        }
        case 'date': {
          const t = new Intl.DateTimeFormat(intlOf(lang), { timeZone: 'Europe/Istanbul', dateStyle: 'full', timeStyle: 'medium' }).format(Date.now())
          // Always Latin digits in 24-hour form, whatever the language, so the parts parse.
          const [h, m, sec] = new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
            .format(Date.now())
            .split(':')
          return print(out(`${t}, ${city}`), out(fmt(tt.date.base60, { h, m, s: sec }), '/culture#procedure'))
        }
        case 'grep':
        case 'search': {
          if (arg.length < 2) return print({ kind: 'err', text: tt.grep.usage })
          const done = later()
          void fetch(`/api/search?lang=${lang}&q=${encodeURIComponent(arg)}`)
            .then(r => r.json())
            .then(({ hits }: { hits: { kind: string; title: string; detail: string; href: string }[] }) =>
              hits.length
                ? done(...hits.map(h => out(`${h.kind.padEnd(9)}${h.title}${h.detail ? `, ${h.detail}` : ''}`, h.href)))
                : done(out(fmt(tt.grep.none, { query: arg })))
            )
            .catch(() => done({ kind: 'err', text: tt.grep.down }))
          return
        }
        case 'issues':
        case 'todo': {
          const done = later()
          void fetch('/api/issues')
            .then(r => r.json())
            .then(({ total, items }: { total: number; items: { repo: string; number: number; title: string; url: string }[] }) =>
              done(
                out(fmt(tt.issues.total, { total })),
                ...items.map(i => out(`  ${`${i.repo}#${i.number}`.padEnd(22)}${i.title}`, i.url)),
                out(tt.issues.howTo)
              )
            )
            .catch(() => done({ kind: 'err', text: tt.issues.down }))
          return
        }
        case 'mcp':
          return print(out(tt.mcp.intro), out(`  claude mcp add --transport http hhs ${location.origin}/mcp`), out(tt.mcp.then))
        case 'ctf': {
          const done = solved()
          return print(
            out(fmt(tt.ctf.intro, { found: done.length, total: flags.length })),
            ...flags.map((f, i) => out(`${done.includes(i) ? '[x]' : '[ ]'} ${tt.ctf.hints[String(i + 1) as keyof typeof tt.ctf.hints] ?? f.hint}`)),
            out(tt.ctf.submit)
          )
        }
        case 'submit': {
          const flag = args.join(' ').trim()
          if (!flag) return print({ kind: 'err', text: tt.submit.usage })
          if (!globalThis.crypto?.subtle) return print({ kind: 'err', text: tt.submit.https })
          const done = later()
          void checkFlag(flag).then(i => {
            if (i < 0) return done({ kind: 'err', text: tt.submit.wrong })
            markSolved(i)
            const n = solved().length
            done(out(n === flags.length ? fmt(tt.submit.all, { total: n }) : fmt(tt.submit.some, { found: n, total: flags.length })))
          })
          return
        }
        case 'finger': {
          const login = args[0]?.replace(/^@/, '')
          if (!login || !/^[a-z\d-]{1,39}$/i.test(login)) return print({ kind: 'err', text: tt.finger.usage })
          print(out(fmt(tt.finger.lighting, { login })))
          setOpen(false)
          router.push(`/?who=${encodeURIComponent(login)}`)
          return
        }
        case 'whoami':
          return print(out(tt.whoami))
        case 'stats':
          return print(
            out(fmt(tt.stats.events, { n: data.eventCount })),
            out(fmt(tt.stats.merges, { n: data.mergeCount })),
            out(fmt(tt.stats.tools, { n: data.tools.length }), '/projects'),
            ...(live ? [out(fmt(tt.stats.stars, { n: live.stars }))] : [])
          )
        case 'fortune': {
          const fortunes = Object.values(tt.fortunes)
          const { quote, by } = fortunes[Math.floor(Math.random() * fortunes.length)]
          return print(out(`"${quote}"`), out(`    ${by}`))
        }
        case 'glider':
          return print(
            out(' . o .'),
            out(' . . o'),
            out(' o o o'),
            out(''),
            out(tt.glider.about),
            out(tt.glider.moves),
            out(tt.glider.link, '/culture#emblem')
          )
        case 'jazari':
          return print(
            ...Object.values(tt.jazari).map(l => out(l)),
            out('/culture#jazari', '/culture#jazari')
          )
        case 'door':
          return print(
            out(
              !door || door.state === 'unknown'
                ? tt.door.unknown
                : door.stale
                  ? door.since
                    ? fmt(tt.door.staleOn, { state: door.state, date: new Date(door.since).toLocaleDateString(intlOf(lang)) })
                    : fmt(tt.door.stale, { state: door.state })
                  : door.state === 'open'
                    ? tt.door.open
                    : tt.door.closed,
              '/spaceapi.json'
            )
          )
        case 'fox':
          print(out(tt.fox))
          setOpen(false)
          window.dispatchEvent(new Event(FOX_EVENT))
          return
        case 'snow': {
          const state = toggleSnow()
          return print(out(misc.snow[state === 'winter' ? 'started' : 'stopped']))
        }
        case 'theme': {
          const theme = namedTheme(arg)
          return print(out(fmt(misc.theme, { theme: theme || arg === 'auto' ? chooseTheme(theme) : currentTheme() })))
        }
        case 'sudo':
          return print({ kind: 'err', text: tt.sudo })
        case 'clear':
          return setLines([])
        case 'exit':
          return setOpen(false)
        default:
          return print({ kind: 'err', text: fmt(tt.notFound, { cmd }) })
      }
    },
    [data, router, door, live, tt, lt, misc, lang, city, later]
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
        aria-label={tt.label}
        onClick={e => e.stopPropagation()}
        className="w-full max-w-2xl overflow-hidden rounded-lg border border-white/15 bg-panel font-pixel text-[13px] leading-[1.65] text-mortar shadow-[0_30px_80px_-20px_rgba(0,0,0,0.8)]"
      >
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-2 text-[11px] text-ash">
          <span>guest@hhs: ~</span>
          <span>{tt.close}</span>
        </div>
        <div ref={scroller} className="max-h-[50vh] overflow-y-auto px-4 py-3" aria-live="polite">
          <p className="text-flag">{fmt(tt.welcome, { city })}</p>
          {lines.map((l, i) => (
            <p key={i} className={`whitespace-pre-wrap ${l.kind === 'in' ? 'mt-2 text-white' : l.kind === 'err' ? 'text-stop' : l.kind === 'wait' ? 'animate-pulse text-shade' : 'text-dust'}`}>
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
