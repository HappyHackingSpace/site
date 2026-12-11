import { afterEach, describe, expect, it, vi } from 'vitest'
import { bannedGithubUsers } from './banned'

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
