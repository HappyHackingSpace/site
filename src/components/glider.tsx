/** The hacker emblem: the Game of Life glider on its 3x3 grid. */
export function Glider({ size = 36 }: { size?: number }) {
  const live = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]
  return (
    <svg width={size} height={size} viewBox="0 0 30 30" aria-label="The hacker emblem, a glider" role="img">
      {Array.from({ length: 9 }, (_, i) => {
        const x = i % 3, y = Math.floor(i / 3)
        const on = live.some(([lx, ly]) => lx === x && ly === y)
        return (
          <rect key={i} x={x * 10 + 0.5} y={y * 10 + 0.5} width="9" height="9" className={on ? 'fill-flag' : 'fill-none stroke-current opacity-40'} />
        )
      })}
    </svg>
  )
}
