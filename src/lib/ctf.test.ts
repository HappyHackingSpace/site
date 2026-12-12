import { describe, expect, it } from 'vitest'
import { flags, sha256 } from './ctf'

// The flags themselves live where they are hidden; this keeps the hashes in step.
describe('capture-the-flag', () => {
  it('has a hash for every hidden flag, in order', async () => {
    const hidden = ['HHS{kn0w1ng_1s_0w1ng}', 'HHS{r0b0ts_r34d_c0mm3nts}', 'HHS{h34d3rs_t3ll_st0r13s}', 'HHS{t4p3_n3v3r_l13s}', 'HHS{d14l_1n_t0_4m3d}', 'HHS{v13w_s0urc3_2007}']
    expect(await Promise.all(hidden.map(sha256))).toEqual(flags.map(f => f.hash))
  })
})
