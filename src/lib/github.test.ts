import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('next/cache', () => ({ cacheLife: () => {} }))

const { getRepos, getReadme } = await import('./github')

afterEach(() => vi.unstubAllGlobals())

describe('GitHub outages', () => {
  it('fall back to empty instead of failing the page', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 403 })))
    expect(await getRepos()).toEqual([])
    expect(await getReadme('x')).toBeNull()
  })

  it('treat a rejected token as an outage too', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 401 })))
    expect(await getRepos()).toEqual([])
  })
  it('serve the last good answer when GitHub fails later', async () => {
    const repo = { name: 'kept', description: null, stargazers_count: 1, pushed_at: '2026-01-01T00:00:00Z', html_url: 'https://github.com/x/kept', private: false, fork: false, archived: false, language: null, topics: [] }
    vi.stubGlobal('fetch', vi.fn(async (url: string) => new Response(url.includes('/readme') ? '# Kept' : JSON.stringify([repo]), { status: 200 })))
    expect(await getReadme('kept')).toBe('# Kept')
    expect((await getRepos()).map(r => r.name)).toEqual(['kept'])
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 403 })))
    expect(await getReadme('kept')).toBe('# Kept')
    expect((await getRepos()).map(r => r.name)).toEqual(['kept'])
  })

  it('treat a missing file as nothing, not an outage', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 404 })))
    expect(await getReadme('x')).toBeNull()
  })
})
