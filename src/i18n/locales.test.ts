import { describe, expect, it } from 'vitest'
import { localize, negotiate, switchPath } from './locales'

describe('negotiate', () => {
  it('picks the first supported language by weight', () => {
    expect(negotiate('nl-NL,nl;q=0.9,tr;q=0.8,en;q=0.7')).toBe('tr')
    expect(negotiate('pt-BR,pt;q=0.9')).toBe('pt')
  })
  it('maps bare Kurdish and Zazaki codes to a dialect', () => {
    expect(negotiate('ku')).toBe('kmr')
    expect(negotiate('ku-Arab')).toBe('ckb')
    expect(negotiate('diq')).toBe('zza')
  })
  it('returns null when nothing matches', () => {
    expect(negotiate('nl,sv;q=0.5')).toBeNull()
    expect(negotiate(null)).toBeNull()
  })
})

describe('localize', () => {
  it('prefixes pages but not English, files or the API', () => {
    expect(localize('kmr', '/events')).toBe('/kmr/events')
    expect(localize('kmr', '/')).toBe('/kmr')
    expect(localize('en', '/events')).toBe('/events')
    expect(localize('tr', '/events.ics')).toBe('/events.ics')
    expect(localize('tr', '/api/live')).toBe('/api/live')
    expect(localize('tr', 'https://example.com')).toBe('https://example.com')
  })
  it('switches the language of the current page', () => {
    expect(switchPath('/tr/events/x', 'ckb')).toBe('/ckb/events/x')
    expect(switchPath('/events/x', 'tr')).toBe('/tr/events/x')
    expect(switchPath('/tr', 'en')).toBe('/')
  })
})
