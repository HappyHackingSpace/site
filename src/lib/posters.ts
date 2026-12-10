export type Poster = { photo: string; slug: string; title: string; date: string; uses: number }

type Announced = { slug: string; title: string; start: Date; photo: string | null }

/**
 * Each poster once, in the order given, linked to the first event that used it.
 * Weekly series reuse one poster, so `uses` counts how many events it announced.
 */
export function postersOf(events: Announced[], date: (d: Date) => string): Poster[] {
  const wall = new Map<string, Poster>()
  for (const e of events) {
    if (!e.photo) continue
    const seen = wall.get(e.photo)
    if (seen) seen.uses++
    else wall.set(e.photo, { photo: e.photo, slug: e.slug, title: e.title, date: date(e.start), uses: 1 })
  }
  return [...wall.values()]
}
