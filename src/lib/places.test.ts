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

  it('leaves links, hashtags and longer words alone', () => {
    expect(placeName('Chat: https://t.me/diyarbakirdevelopers #diyarbakır', 'Amed')).toBe('Chat: https://t.me/diyarbakirdevelopers #diyarbakır')
    expect(placeName('q=diyarbak%C4%B1r and Diyarbakırlı hackers', 'Amed')).toBe('q=diyarbak%C4%B1r and Diyarbakırlı hackers')
    expect(placeName('around Diyarbakır, consider', 'Amed')).toBe('around Amed, consider')
  })

  it('keeps institutions under their legal names', () => {
    expect(placeName('Diyarbakır Ticaret ve Sanayi Odası', 'Amed')).toBe('Diyarbakır Ticaret ve Sanayi Odası')
    expect(placeName('TRT Diyarbakır Bölge Müdürlüğü', 'Amed')).toBe('TRT Diyarbakır Bölge Müdürlüğü')
  })
})
