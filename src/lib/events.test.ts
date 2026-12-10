import { describe, expect, it } from 'vitest'
import { eventKinds, langOf, plainText, rollWeekly, type HHSEvent } from './events'

const at = (s: string) => new Date(`${s}+03:00`)
const weekly = (start: string, end: string): HHSEvent => ({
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
