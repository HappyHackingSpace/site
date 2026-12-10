import { describe, expect, it } from 'vitest'
import { directionsUrl, placeName } from './places'

describe('directionsUrl', () => {
  it('has none for online events', () => {
    expect(directionsUrl('Online')).toBeNull()
    expect(directionsUrl(null)).toBeNull()
  })

  it('sends the HQ to its full registered address', () => {
    expect(decodeURIComponent(directionsUrl('Happy Hacking Space HQ (Diyarbakir)')!)).toContain('Talaytepe')
  })

  it('places other venues in Diyarbakır', () => {
    expect(decodeURIComponent(directionsUrl('Medya Pirtûk / Coffee&Sahaf')!)).toContain('Medya Pirtûk / Coffee&Sahaf, Diyarbakır')
  })
})

describe('placeName', () => {
  it('names the city the way the reader does', () => {
    expect(placeName('Happy Hacking Space HQ (Diyarbakir)', 'Amed')).toBe('Happy Hacking Space HQ (Amed)')
    expect(placeName('Sümer Park, Diyarbakır', 'Amed')).toBe('Sümer Park, Amed')
    expect(placeName('Sümer Park, Diyarbakır', 'Diyarbakır')).toBe('Sümer Park, Diyarbakır')
  })
})
