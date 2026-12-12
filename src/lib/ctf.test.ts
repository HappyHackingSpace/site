import { describe, expect, it } from 'vitest'
import { checkFlag, flags, normalizeFlag, sha256 } from './ctf'

describe('flags', () => {
  it('forgive case, spaces and a missing wrapper', () => {
    expect(normalizeFlag('HHS{S4MPL3 T4P3 42}')).toBe('HHS{s4mpl3_t4p3_42}')
    expect(normalizeFlag('  s4mpl3 t4p3 42 ')).toBe('HHS{s4mpl3_t4p3_42}')
    expect(normalizeFlag('hhs{s4mpl3_t4p3_42}')).toBe('HHS{s4mpl3_t4p3_42}')
  })
  it('accept a flag typed exactly as the tape punches it', async () => {
    const list = [{ hash: await sha256('HHS{s4mpl3_t4p3_42}') }]
    expect(await checkFlag('S4MPL3 T4P3 42', list)).toBe(0)
    expect(await checkFlag('HHS{nope}', list)).toBe(-1)
  })
  it('ship six hashes and no flags', () => {
    expect(flags).toHaveLength(6)
    for (const f of flags) expect(f.hash).toMatch(/^[0-9a-f]{64}$/)
  })
})
