import { afterEach, describe, expect, it, vi } from 'vitest'

vi.mock('server-only', () => ({}))
const { flag, tapeText } = await import('./flags')

afterEach(() => vi.unstubAllEnvs())

describe('flags from the environment', () => {
  it('read each flag by position', () => {
    vi.stubEnv('CTF_FLAGS', 'HHS{a_1},HHS{b_2},HHS{c_3},HHS{d_4},HHS{e_5},HHS{f_6}')
    expect(flag(1)).toBe('HHS{a_1}')
    expect(flag(6)).toBe('HHS{f_6}')
  })
  it('fall back to a placeholder when unset or malformed', () => {
    vi.stubEnv('CTF_FLAGS', 'HHS{ok_1},<script>')
    expect(flag(2)).toBe('HHS{not_set}')
    expect(flag(5)).toBe('HHS{not_set}')
  })
  it('spell a flag the way the 1955 tape can punch it', () => {
    expect(tapeText('HHS{s4mpl3_t4p3_42}')).toBe('S4MPL3 T4P3 42')
  })
})
