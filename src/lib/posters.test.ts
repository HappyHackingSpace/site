import { describe, expect, it } from 'vitest'
import { postersOf } from './posters'

const ev = (slug: string, photo: string | null, day: number) => ({ slug, title: slug, start: new Date(2026, 0, day), photo })

describe('postersOf', () => {
  it('shows each poster once and counts the events it announced', () => {
    const wall = postersOf([ev('weekly-3', 'a.jpg', 3), ev('workshop', 'b.jpg', 2), ev('weekly-1', 'a.jpg', 1), ev('no-photo', null, 1)], d => String(d.getDate()))
    expect(wall).toEqual([
      { photo: 'a.jpg', slug: 'weekly-3', title: 'weekly-3', date: '3', uses: 2 },
      { photo: 'b.jpg', slug: 'workshop', title: 'workshop', date: '2', uses: 1 }
    ])
  })

  it('groups a weekly series even when each week has its own image', () => {
    const wall = postersOf(
      [
        { slug: 'cp-2', title: 'Competitive Programming Club - Weekly Challenge #2', start: new Date(2026, 0, 9), photo: 'two.jpg' },
        { slug: 'cp-1', title: 'Competitive Programming Club - Weekly Challenge #1', start: new Date(2026, 0, 2), photo: 'one.jpg' }
      ],
      () => ''
    )
    expect(wall).toHaveLength(1)
    expect(wall[0]).toMatchObject({ slug: 'cp-2', photo: 'two.jpg', uses: 2 })
  })
})
