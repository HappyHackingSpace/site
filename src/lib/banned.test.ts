import { afterEach, describe, expect, it, vi } from 'vitest'
import { bannedGithubUsers, scrubBanned } from './banned'

describe('bannedGithubUsers', () => {
  afterEach(() => vi.unstubAllEnvs())
  it('reads comma-separated logins, ignoring case and spaces', () => {
    vi.stubEnv('BANNED_GITHUB_USERS', ' Alice, bob ,,')
    expect([...bannedGithubUsers()]).toEqual(['alice', 'bob'])
  })
  it('blocks nobody when unset', () => {
    vi.stubEnv('BANNED_GITHUB_USERS', '')
    expect(bannedGithubUsers().size).toBe(0)
  })
})

describe('scrubBanned', () => {
  const banned = new Set(['mallory'])
  it('drops lines and table cells naming a banned person', () => {
    const md = ['# Tool', 'Built by [@mallory](https://github.com/mallory)', '<table><tr><td><a href="https://github.com/mallory"><img alt="mallory"/></a></td><td>alice</td></tr></table>', 'Thanks alice'].join('\n')
    const out = scrubBanned(md, banned)
    expect(out).not.toMatch(/mallory/i)
    expect(out).toContain('<td>alice</td>')
    expect(out).toContain('Thanks alice')
  })
  it('keeps longer names that only contain a banned one', () => {
    expect(scrubBanned('by malloryson', banned)).toBe('by malloryson')
  })
  it('drops contributor-grid images', () => {
    expect(scrubBanned('![c](https://contrib.rocks/image?repo=x/y)\n<img src="https://contrib.rocks/image?repo=x/y" />', new Set())).not.toMatch(/contrib\.rocks/)
  })
})
