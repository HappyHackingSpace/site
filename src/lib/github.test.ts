import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('next/cache', () => ({ cacheLife: () => {} }))

const { getRepos, getReadme, orEmpty, GitHubDown } = await import('./github')

afterEach(() => vi.unstubAllGlobals())

describe('GitHub outages', () => {
  it('fall back to empty instead of failing the page', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 403 })))
    expect(await getRepos()).toEqual([])
    expect(await getReadme('x')).toBeNull()
  })
  it('recognise the outage after it crosses a cache boundary as a plain error', async () => {
    const crossed = new Error(new GitHubDown('/search/issues?q=secret').message)
    expect(crossed.message).toBe('GitHubDown: /search/issues')
    expect(await orEmpty(Promise.reject(crossed), 'empty')).toBe('empty')
  })
  it('still surface real bugs', async () => {
    await expect(orEmpty(Promise.reject(new TypeError('bug')), 'empty')).rejects.toThrow('bug')
  })
  it('treat a rejected token as an outage too', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 401 })))
    expect(await getRepos()).toEqual([])
  })
  it('treat a missing file as nothing, not an outage', async () => {
    vi.stubGlobal('fetch', vi.fn(async () => new Response('', { status: 404 })))
    expect(await getReadme('x')).toBeNull()
  })
})
