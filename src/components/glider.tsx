import { getT } from '@/i18n/server'

/** The hacker emblem: the Game of Life glider on its 3x3 grid. */
export async function Glider({ size = 36, on = 'fill-flag', className }: { size?: number; on?: string; className?: string }) {
  const { t } = await getT()
  const live = [[1, 0], [2, 1], [0, 2], [1, 2], [2, 2]]
  return (
    <svg width={size} height={size} className={className} viewBox="0 0 30 30" aria-label={t.culture.gliderLabel} role="img">
      {Array.from({ length: 9 }, (_, i) => {
        const x = i % 3, y = Math.floor(i / 3)
        return (
          <rect key={i} x={x * 10 + 0.5} y={y * 10 + 0.5} width="9" height="9" className={live.some(([lx, ly]) => lx === x && ly === y) ? on : 'fill-none stroke-current opacity-40'} />
        )
      })}
    </svg>
  )
}
