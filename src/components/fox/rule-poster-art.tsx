import { COLS, paths, PALETTE, ROWS, type Face, type Pose } from './sprites'

// The story each rule's scene tells on the home page, frozen at the moment it
// lands. The foxes keep their real colours on the night, as on the site;
// like there, they are not twins: the one who helps, teaches or fixes is
// grown, the newcomer and the learner are smaller.
const GREY = '#4a4743'
const FLAG = PALETTE.Y

function FoxAt({ x, y, size = 1, flip, pose = 'sit', face = {} }: { x: number; y: number; size?: number; flip?: boolean; pose?: Pose; face?: Face }) {
  const d = paths(pose, face)
  const top = y + ROWS * (1 - size)
  return (
    <g transform={flip ? `translate(${x + COLS * size} ${top}) scale(${-size} ${size})` : `translate(${x} ${top}) scale(${size})`}>
      {Object.entries(d).map(([c, p]) => (
        <path key={c} d={p} fill={PALETTE[c]} />
      ))}
    </g>
  )
}

const HEART = 'M1 0h2v1h-2zM4 0h2v1h-2zM0 1h7v2h-7zM1 3h5v1h-5zM2 4h3v1h-3zM3 5h1v1h-1z'

// A grown fox has walked over to a newcomer sitting alone, and sat down beside them.
function Excellent() {
  return (
    <>
      <FoxAt x={14} y={6} face={{ look: 1 }} />
      <path d={HEART} transform="translate(32 4)" fill={FLAG} />
      <FoxAt x={38} y={6} size={0.7} flip face={{ look: 1 }} />
    </>
  )
}

// A wall with one brick missing, and the fox who stopped to put it back.
function DoOcracy() {
  const bricks = []
  for (let r = 0; r < 4; r++)
    for (let i = 0; i < 6; i++) {
      const x = 32 + i * 5 + (r % 2 ? 2 : 0)
      if (x + 4 > 62) continue
      if (r === 3 && i === 2) continue
      bricks.push(<rect key={`${r}${i}`} x={x} y={ROWS + 4 - r * 3} width={4} height={2} fill={GREY} />)
    }
  return (
    <>
      {bricks}
      {/* The brick on its way into the gap. */}
      <rect x={44} y={3} width={4} height={2} fill={FLAG} />
      <path d="M45 6.5h0.5v1h-0.5zM46.5 6.5h0.5v1h-0.5z" fill={FLAG} />
      <FoxAt x={10} y={6} face={{ look: 1, swish: true }} />
    </>
  )
}

// A Game of Life spaceship crossing from the fox who knows to a younger one,
// who lights up; its earlier generations fade behind it.
const SHIP = [[1, 1], [4, 1], [5, 2], [1, 3], [5, 3], [2, 4], [3, 4], [4, 4], [5, 4]]
function Owing() {
  return (
    <>
      <FoxAt x={3} y={6} face={{ look: 1 }} />
      {[0.2, 0.45, 1].map((o, i) => (
        <g key={i} transform={`translate(${22 + i * 7} 8)`} opacity={o}>
          {SHIP.map(([x, y]) => (
            <rect key={`${x}${y}`} x={x + 0.1} y={y + 0.1} width={0.8} height={0.8} fill={FLAG} />
          ))}
        </g>
      ))}
      <FoxAt x={47} y={6} size={0.7} flip pose="jump" face={{ look: 1, ear: true }} />
    </>
  )
}

// Pirêze: the stubble left after harvest. The fox has cleared a patch of it,
// and the first shoot is coming up in the bare ground.
function Zero() {
  const stubble = []
  for (let i = 0; i < 30; i++) {
    const x = 2 + i * 2
    if (x > 26 && x < 48) continue
    const tall = 2 + ((i * 7) % 3)
    stubble.push(<rect key={i} x={x} y={ROWS + 6 - tall} width={1} height={tall} fill={GREY} />)
  }
  return (
    <>
      {stubble}
      {/* The cleared patch, raked into rows. */}
      <rect x={27} y={ROWS + 5} width={20} height={1} fill="#2e2b28" />
      <path d={`M38 ${ROWS - 2}h1v7h-1zM35 ${ROWS}h3v1h-3zM34 ${ROWS - 1}h1v1h-1zM39 ${ROWS - 2}h3v1h-3zM42 ${ROWS - 3}h1v1h-1z`} fill={FLAG} />
      <FoxAt x={7} y={6} pose="walkA" face={{ look: 1 }} />
    </>
  )
}

export function RulePosterArt({ n, label, className = '' }: { n: 0 | 1 | 2 | 3; label: string; className?: string }) {
  return (
    <svg viewBox={`0 0 64 ${ROWS + 8}`} className={className} role="img" aria-label={label} shapeRendering="crispEdges">
      {Array.from({ length: 32 }, (_, i) => (
        <rect key={i} x={i * 2} y={ROWS + 6} width={1} height={0.5} fill={GREY} />
      ))}
      {n === 0 ? <Zero /> : n === 1 ? <Excellent /> : n === 2 ? <DoOcracy /> : <Owing />}
    </svg>
  )
}
