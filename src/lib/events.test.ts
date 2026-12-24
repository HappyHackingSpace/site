import { describe, expect, it } from 'vitest'
import { eventKinds, langOf, pastEvents, plainText, rollWeekly, type HHSEvent } from './events'

const at = (s: string) => new Date(`${s}+03:00`)
const weekly = (start: string, end: string, until: Date | null = null): HHSEvent => ({
  slug: 'hhs-weekly',
  title: 'HHS Weekly',
  body: '',
  start: at(start),
  end: at(end),
  location: 'HQ',
  leader: null,
  leaderUrl: null,
  photo: null,
  youtube: null,
  cadence: 'Weekly',
  until,
  recurringId: 'hhs-weekly',
  isCanceled: false
})

describe('rollWeekly', () => {
  it('moves a past weekly event to its next meeting, keeping the time', () => {
    const e = rollWeekly(weekly('2026-12-01T19:00:00', '2026-12-01T20:00:00'), at('2026-12-10T03:00:00').getTime())
    expect(e.start).toEqual(at('2026-12-15T19:00:00'))
    expect(e.end).toEqual(at('2026-12-15T20:00:00'))
  })

  it('keeps an event that is still running', () => {
    const e = weekly('2026-12-08T19:00:00', '2026-12-08T20:00:00')
    expect(rollWeekly(e, at('2026-12-08T19:30:00').getTime())).toBe(e)
  })

  it('leaves one-off events alone', () => {
    const e = { ...weekly('2026-01-01T19:00:00', '2026-01-01T20:00:00'), cadence: null }
    expect(rollWeekly(e, Date.now())).toBe(e)
  })

  it('rolls bounded weekly series up to its until date and stops after it', () => {
    const until = at('2027-04-28T23:59:59')
    const base = weekly('2027-04-21T20:00:00', '2027-04-21T21:00:00', until)
    const finalSession = rollWeekly(base, at('2027-04-22T10:00:00').getTime())
    expect(finalSession.start).toEqual(at('2027-04-28T20:00:00'))
    expect(finalSession.end).toEqual(at('2027-04-28T21:00:00'))

    const afterEnd = rollWeekly(finalSession, at('2027-04-29T10:00:00').getTime())
    expect(afterEnd).toBe(finalSession)
  })
})

describe('pastEvents', () => {
  it('excludes recurring series definitions even when their seed date has passed', () => {
    const seed = weekly('2026-12-30T20:00:00', '2026-12-30T21:00:00')
    const archived: HHSEvent = {
      ...weekly('2026-12-23T20:00:00', '2026-12-23T21:00:00'),
      slug: 'happy-15x-2026-12-23',
      cadence: null
    }
    const res = pastEvents([archived, seed], at('2026-12-31T10:00:00').getTime())
    expect(res.map(e => e.slug)).toEqual(['happy-15x-2026-12-23'])
  })
})

describe('content helpers', () => {
  it('strips markup and entities', () => {
    expect(plainText('<p>Git&nbsp;&amp; GitHub</p>\n<b>workshop</b>')).toBe('Git & GitHub workshop')
  })

  it('recognises Turkish text', () => {
    expect(langOf('Her Salı saat 19:00da buluşuyoruz, hazırlanman gereken bir şey yok')).toBe('tr')
    expect(langOf('Every Tuesday at 19:00')).toBeUndefined()
  })

  it('sorts events into kinds by title', () => {
    expect(eventKinds.hackathons.test('Hackathon: Cultural Heritage')).toBe(true)
    expect(eventKinds.workshops.test('Elektronik Lab Atölyesi')).toBe(true)
    expect(eventKinds.amas.test('AMA: Safa Orhan')).toBe(true)
    expect(eventKinds.amas.test('Drama night')).toBe(false)
  })
})
