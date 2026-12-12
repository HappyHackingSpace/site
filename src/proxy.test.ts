import { NextRequest } from 'next/server'
import { describe, expect, it } from 'vitest'
import { proxy } from './proxy'

const run = (path: string, lang?: string) =>
  proxy(new NextRequest(`https://happyhacking.space${path}`, { headers: lang ? { 'accept-language': lang } : {} }))

describe('proxy canonical', () => {
  it('points English pages at their unprefixed address', () => {
    expect(run('/blog/x', 'en').headers.get('link')).toBe('<https://happyhacking.space/blog/x>; rel="canonical"')
    expect(run('/', 'en').headers.get('link')).toBe('<https://happyhacking.space>; rel="canonical"')
  })

  it('points other languages at their own address', () => {
    expect(run('/tr/blog/x').headers.get('link')).toBe('<https://happyhacking.space/tr/blog/x>; rel="canonical"')
  })

  it('sends none on a redirect', () => {
    const res = run('/blog/x', 'tr')
    expect(res.status).toBe(307)
    expect(res.headers.get('link')).toBeNull()
  })
})

describe('proxy share images', () => {
  it('serves English share images at the /en address Next writes into the page', () => {
    for (const path of ['/en/opengraph-image?a234bae9e9926545', '/en/blog/x/opengraph-image-pwwwzc?fb94d8de5c86ad6b', '/en/twitter-image']) {
      const res = run(path)
      expect(res.status, path).toBe(200)
      expect(res.headers.get('location'), path).toBeNull()
    }
  })

  it('still sends other /en pages to the unprefixed address', () => {
    expect(run('/en/blog/opengraph-imagery').headers.get('location')).toBe('https://happyhacking.space/blog/opengraph-imagery')
  })
})

