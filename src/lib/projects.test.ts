import { describe, expect, it } from 'vitest'
import en from '@/i18n/dict/en'
import type { Repo } from '@/lib/github'
import { liveProjects } from './projects'

const NOW = Date.parse('2026-12-12T00:00:00Z')
const repo = (name: string, stars: number, pushedAt = '2026-12-01T00:00:00Z', extra: Partial<Repo> = {}): Repo => ({
  name, description: `${name} from GitHub`, stars, pushedAt, url: `https://github.com/HappyHackingSpace/${name}`, language: null, fork: false, archived: false, ...extra
})

describe('liveProjects', () => {
  it('ranks active own repos by stars and drops forks, archived, stale and plumbing', () => {
    const repos = [repo('a', 5), repo('b', 50), repo('fork', 99, undefined, { fork: true }), repo('old', 80, '2024-01-01T00:00:00Z'), repo('gone', 70, undefined, { archived: true }), repo('.github', 60)]
    expect(liveProjects(en, repos, 11, NOW).map(p => p.name)).toEqual(['b', 'a'])
  })
  it('uses our copy and Kurdish name when we have them', () => {
    const [p] = liveProjects(en, [repo('dit', 3)], 11, NOW)
    expect(p.name).toBe('dît')
    expect(p.summary).toBe(en.projects.tools.dit.summary)
  })
  it('stops at the limit', () => {
    expect(liveProjects(en, Array.from({ length: 20 }, (_, i) => repo(`r${i}`, i)), 11, NOW)).toHaveLength(11)
  })
})
