import { COLS, paths, ROWS, type Face, type Pose } from './sprites'

// The story each rule's scene tells on the home page, frozen at the moment it
// lands, in two inks for the printed posters: the foxes and things in basalt,
// with their muzzles and eyes cut out to the yellow paper.
const INK = 'currentColor'
const PAPER = 'var(--color-flag)'

function FoxAt({ x, y, flip, pose = 'sit', face = {} }: { x: number; y: number; flip?: boolean; pose?: Pose; face?: Face }) {
  const d = paths(pose, face)
  return (
    <g transform={flip ? `translate(${x + COLS} ${y}) scale(-1 1)` : `translate(${x} ${y})`}>
      <path d={d.Y} fill={INK} />
      {d.W && <path d={d.W} fill={PAPER} />}
      {d.E && <path d={d.E} fill={PAPER} />}
      {d.K && <path d={d.K} fill={INK} />}
    </g>
  )
}

const HEART = 'M1 0h2v1h-2zM4 0h2v1h-2zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z'

// Two foxes, equals, and what passes between them.
function Excellent() {
  return (
    <>
      <FoxAt x={6} y={8} face={{ look: 1 }} />
      <path d={HEART} transform="translate(28.5 3)" fill={INK} />
      <FoxAt x={40} y={8} flip face={{ look: 1 }} />
    </>
  )
}

// A wall with one brick missing, and the fox who stopped to put it back.
function DoOcracy() {
  const bricks = []
  for (let r = 0; r < 4; r++)
    for (let i = 0; i < 6; i++) {
      const x = 30 + i * 5 + (r % 2 ? 2 : 0)
      const y = 22 - r * 3 - 2
      if (x + 4 > 63) continue
      const hole = r === 3 && i === 2
      if (!hole) bricks.push(<rect key={`${r}${i}`} x={x} y={y} width={4} height={2} fill={INK} />)
    }
  return (
    <>
      {bricks}
      {/* The brick on its way into the gap. */}
      <rect x={42} y={3} width={4} height={2} fill={INK} />
      <path d="M43 6.5h0.5v1h-0.5zM44.5 6.5h0.5v1h-0.5z" fill={INK} />
      <FoxAt x={10} y={8} face={{ look: 1, swish: true }} />
    </>
  )
}

// A Game of Life spaceship crossing from the fox who knows to the fox who asked,
// its earlier generations fading behind it.
const SHIP = [[1, 1], [4, 1], [5, 2], [1, 3], [5, 3], [2, 4], [3, 4], [4, 4], [5, 4]]
function Owing() {
  return (
    <>
      <FoxAt x={2} y={8} face={{ look: 1 }} />
      {[0.2, 0.45, 1].map((o, i) => (
        <g key={i} transform={`translate(${21 + i * 7} 7)`} opacity={o}>
          {SHIP.map(([x, y]) => (
            <rect key={`${x}${y}`} x={x + 0.1} y={y + 0.1} width={0.8} height={0.8} fill={INK} />
          ))}
        </g>
      ))}
      <FoxAt x={45} y={8} flip face={{ look: 1, ear: true }} />
    </>
  )
}

export function RulePosterArt({ n, label, className }: { n: 1 | 2 | 3; label: string; className?: string }) {
  return (
    <svg viewBox={`0 0 64 ${ROWS + 8}`} className={className} role="img" aria-label={label} shapeRendering="crispEdges">
      {n === 1 ? <Excellent /> : n === 2 ? <DoOcracy /> : <Owing />}
    </svg>
  )
}
