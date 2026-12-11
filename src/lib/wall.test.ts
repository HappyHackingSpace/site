import { afterEach, describe, expect, it, vi } from 'vitest'
import { blockedLogins } from './wall'

describe('blockedLogins', () => {
  afterEach(() => vi.unstubAllEnvs())
  it('reads comma-separated logins, ignoring case and spaces', () => {
    vi.stubEnv('WALL_BLOCKED', ' Alice, bob ,,')
    expect([...blockedLogins()]).toEqual(['alice', 'bob'])
  })
  it('blocks nobody when unset', () => {
    vi.stubEnv('WALL_BLOCKED', '')
    expect(blockedLogins().size).toBe(0)
  })
})
