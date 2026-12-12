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
