export type Poster = { photo: string; slug: string; title: string; date: string; uses: number }

type Announced = { slug: string; title: string; start: Date; photo: string | null }

// A series keeps its name and poster design week to week; only numbers and dates change.
export const seriesOf = (title: string) =>
  title
    .toLocaleLowerCase('tr')
    .replace(/[\d#№.,:;!?()[\]{}'"’|/\\-]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

/**
 * Each series once, in the order given, shown with the poster of its first event.
 * `uses` counts how many events the series' posters announced.
 */
export function postersOf(events: Announced[], date: (d: Date) => string): Poster[] {
  const wall = new Map<string, Poster>()
  for (const e of events) {
    if (!e.photo) continue
    const key = seriesOf(e.title) || e.photo
    const seen = wall.get(key)
    if (seen) seen.uses++
    else wall.set(key, { photo: e.photo, slug: e.slug, title: e.title, date: date(e.start), uses: 1 })
  }
  return [...wall.values()]
}
