import { intlOf } from '@/i18n/locales'
import { readdir, readFile } from 'node:fs/promises'
import { join, basename } from 'node:path'
import { cacheLife } from 'next/cache'
import { parseFrontmatter } from './event-schema.mjs'

const EVENTS_DIR = join(process.cwd(), 'content', 'events')

// Event times are written in Diyarbakır local time without an offset.
const TZ_OFFSET = '+03:00'
export const TIME_ZONE = 'Europe/Istanbul'

export type HHSEvent = {
  slug: string
  title: string
  body: string
  start: Date
  end: Date
  location: string
  leader: string | null
  leaderUrl: string | null
  photo: string | null
  youtube: string | null
  cadence: string | null
  until: Date | null
  recurringId: string | null
  isCanceled: boolean
}

type Raw = { file: string; data: Record<string, string | boolean | null>; body: string }

const toDate = (s: unknown) => new Date(`${String(s).replace(' ', 'T')}${TZ_OFFSET}`)

async function readDir(dir: string): Promise<Raw[]> {
  const files = await readdir(dir).catch(() => [] as string[])
  return Promise.all(
    files
      .filter(f => f.endsWith('.md') && f !== 'README.md')
      .map(async f => ({
        file: basename(f, '.md'),
        ...parseFrontmatter(await readFile(join(dir, f), 'utf8'))
      }))
  )
}

const str = (v: unknown) => (typeof v === 'string' && v ? v : null)

function toEvent({ file, data, body }: Raw, cadence: string | null = null): HHSEvent | null {
  const startRaw = data.start ?? data.next
  if (!startRaw) return null
  const start = toDate(startRaw)
  const end = data.end
    ? toDate(data.end)
    : new Date(start.getTime() + Number(data.durationMinutes ?? 60) * 60_000)
  const username = str(data.leaderUsername)
  const untilRaw = str(data.until)
  const until = untilRaw
    ? toDate(untilRaw.includes(' ') || untilRaw.includes('T') ? untilRaw : `${untilRaw} 23:59:59`)
    : null
  return {
    slug: str(data.slug) ?? file,
    title: str(data.title) ?? file,
    body,
    start,
    end,
    location: str(data.location) ?? 'Online',
    leader: str(data.leader),
    leaderUrl: str(data.leaderUrl) ?? (username ? `https://github.com/${username}` : null),
    photo: str(data.photo),
    youtube: str(data.youtube),
    cadence,
    until: until && !isNaN(until.getTime()) ? until : null,
    recurringId: str(data.recurringId) ?? (cadence ? file : null),
    isCanceled: data.isCanceled === true
  }
}

// Event files only change on deploy, so one read serves every request.
export async function getEvents(): Promise<HHSEvent[]> {
  'use cache'
  cacheLife('max')
  const [upcoming, past, recurring] = await Promise.all(
    ['upcoming', 'past', 'recurring'].map(d => readDir(join(EVENTS_DIR, d)))
  )
  const series = recurring.map(r => toEvent(r, str(r.data.cadence)))
  const oneOffs = [...upcoming, ...past].map(r => toEvent(r))
  const bySlug = new Map<string, HHSEvent>()
  for (const e of [...oneOffs, ...series]) if (e) bySlug.set(e.slug, e)
  return [...bySlug.values()].sort((a, b) => a.start.getTime() - b.start.getTime())
}

// "Now" is read through the cache so pages can be prerendered; event lists
// only need to roll over hourly.
export async function currentTime() {
  'use cache'
  cacheLife('hours')
  return Date.now()
}

const WEEK = 7 * 24 * 60 * 60_000

// A weekly series whose `next` has passed still happens next week, so roll it
// forward instead of waiting for someone to bump the file.
export function rollWeekly(e: HHSEvent, now: number): HHSEvent {
  if (e.cadence !== 'Weekly' || e.end.getTime() >= now) return e
  const weeks = Math.ceil((now - e.end.getTime()) / WEEK)
  const start = new Date(e.start.getTime() + weeks * WEEK)
  if (e.until && start.getTime() > e.until.getTime()) return e
  return {
    ...e,
    start,
    end: new Date(e.end.getTime() + weeks * WEEK)
  }
}

export const pastEvents = (events: HHSEvent[], now: number) =>
  events.filter(e => !e.cadence && e.end.getTime() < now).reverse()

export async function getUpcoming() {
  const now = await currentTime()
  return (await getEvents())
    .map(e => rollWeekly(e, now))
    .filter(e => !e.isCanceled && e.end.getTime() >= now && (!e.until || e.start.getTime() <= e.until.getTime()))
    .sort((a, b) => a.start.getTime() - b.start.getTime())
}

export async function getPast() {
  const now = await currentTime()
  return pastEvents(await getEvents(), now)
}

export async function getEvent(slug: string) {
  const event = (await getEvents()).find(e => e.slug === slug)
  return event ? rollWeekly(event, await currentTime()) : null
}

export const formatDate = (d: Date, opts: Intl.DateTimeFormatOptions, lang = 'en') =>
  new Intl.DateTimeFormat(intlOf(lang), { timeZone: TIME_ZONE, ...opts }).format(d)

export const plainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/\s+/g, ' ')
    .trim()

// Many events and posts are written in Turkish. Marking them lets screen
// readers and translators pick the right language.
export const langOf = (text: string) => ((text.match(/[ğşıİĞŞ]/g)?.length ?? 0) > 3 ? 'tr' : undefined)

// Kinds of event, recognised by title. Each has its own page.
export const eventKinds = {
  hackathons: /hackathon|code ?jam|ctf/i,
  workshops: /workshop|atölye/i,
  amas: /^AMA/i
} as const
