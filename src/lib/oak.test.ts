import { describe, expect, it } from 'vitest'
import { growOak } from './oak'
import type { Week } from './spacetime-sim'

const weeks: Week[] = Array.from({ length: 40 }, (_, w) => ({
  start: Date.UTC(2024, 0, 1) + w * 7 * 86_400_000,
  label: `w${w}`,
  seeds: [
    { kind: 'meetup', title: 'HHS Weekly', slug: `weekly-${w}` },
    ...(w % 3 === 0 ? [{ kind: 'merge' as const, repo: 'vt', who: w % 2 ? 'ada' : 'linus' }] : []),
    ...(w === 20 ? [{ kind: 'workshop' as const, title: 'Git 101', slug: 'git-101' }] : [])
  ]
}))

describe('growOak', () => {
  const oak = growOak(weeks)

  it('is grown in order, so a week is a prefix', () => {
    for (let i = 1; i < oak.voxels.length; i++) expect(oak.voxels[i].week).toBeGreaterThanOrEqual(oak.voxels[i - 1].week)
  })

  it('has a leaf for every merge and a limb for the repo', () => {
    const merges = weeks.flatMap(w => w.seeds).filter(s => s.kind === 'merge').length
    expect(oak.refs.filter(r => r.kind === 'merge')).toHaveLength(merges)
    expect(oak.voxels.filter(v => v.part === 'leaf').length).toBeGreaterThan(merges * 0.9)
    expect(oak.refs.find(r => r.kind === 'repo')).toMatchObject({ repo: 'vt', people: 2 })
  })

  it('grows a root for the meetup series and an acorn for the workshop', () => {
    expect(oak.refs.find(r => r.kind === 'series')).toMatchObject({ title: 'HHS Weekly', count: 40 })
    expect(oak.voxels.some(v => v.part === 'acorn' && v.week === 20)).toBe(true)
  })

  it('is the same tree every time', () => {
    expect(growOak(weeks).voxels).toEqual(oak.voxels)
  })

  it('sprouts new work on the right limb', () => {
    const before = oak.refs.length
    const s = oak.sprout('vt', 'grace')
    expect(s.fresh).toBeUndefined()
    expect(oak.refs.length).toBe(before + 1)
    expect(oak.sprout('brand-new', 'grace').fresh).toMatchObject({ kind: 'repo', repo: 'brand-new' })
  })
})
