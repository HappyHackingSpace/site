// Approved archive photos, cropped square and packed into one sprite so the wall is one download.
const SPRITE = { src: '/photos/mosaic.webp', cols: 16 }

// The HHS face in the fox's pixels: these cells stay empty and show yellow.
const FACE = [
  '....#####....',
  '..##.....##..',
  '.#.........#.',
  '#...#...#...#',
  '#..##..##...#',
  '#...........#',
  '#...........#',
  '#.#...#...#.#',
  '#..###.###..#',
  '.#.........#.',
  '..##.....##..',
  '....#####....'
]
const COLS = 32
const NARROW = 16 // columns kept on phones, around the face
const ROWS = FACE.length
const LEFT = (COLS - FACE[0].length) / 2 | 0

export type Face = { src: string; name: string }
type Item = { kind: 'face'; src: string; name: string } | { kind: 'photo'; index: number }

/**
 * The people who built HHS as one wall, with the HHS face drawn in yellow by
 * the cells left empty. Event photos fill in while too few people are approved.
 */
export function PhotoWall({ faces, photos, version, label }: { faces: Face[]; photos: number; version: string; label: string }) {
  const pool: Item[] = [
    ...faces.map(f => ({ kind: 'face' as const, ...f })),
    ...(faces.length >= 24 ? [] : Array.from({ length: photos }, (_, index) => ({ kind: 'photo' as const, index })))
  ]
  const narrowFrom = (COLS - NARROW) / 2
  return (
    <div role="img" aria-label={label} data-photo-wall className="grid gap-[3px] max-md:grid-cols-16 md:grid-cols-32">
      {Array.from({ length: ROWS * COLS }, (_, i) => {
        const r = (i / COLS) | 0, c = i % COLS
        const hide = c < narrowFrom || c >= narrowFrom + NARROW ? 'max-md:hidden' : ''
        if (FACE[r][c - LEFT] === '#') return <div key={i} className={`aspect-square bg-flag ${hide}`} />
        // Neighbours across and down are 1 and 13 apart in the pool, so they never repeat.
        const item = pool.length ? pool[(c + r * 13) % pool.length] : null
        if (!item) return <div key={i} className={`aspect-square bg-seam ${hide}`} />
        if (item.kind === 'face')
          // eslint-disable-next-line @next/next/no-img-element -- GitHub avatars at a fixed small size
          return <img key={i} src={item.src} alt="" loading="lazy" referrerPolicy="no-referrer" className={`aspect-square w-full object-cover ${hide}`} />
        return (
          <div
            key={i}
            className={`aspect-square ${hide}`}
            style={{
              backgroundImage: `url(${SPRITE.src}?v=${version})`,
              backgroundSize: `${SPRITE.cols * 100}% ${Math.ceil(photos / SPRITE.cols) * 100}%`,
              backgroundPosition: `${((item.index % SPRITE.cols) / (SPRITE.cols - 1)) * 100}% ${Math.ceil(photos / SPRITE.cols) > 1 ? (((item.index / SPRITE.cols) | 0) / (Math.ceil(photos / SPRITE.cols) - 1)) * 100 : 0}%`
            }}
          />
        )
      })}
    </div>
  )
}
