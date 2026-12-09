const DAY = 24 * 3600_000

/** Each square is a day; brighter means more pull requests merged by people that day. */
export function ActivityGrid({ days, end, weeks = 26 }: { days: Record<string, number>; end: number; weeks?: number }) {
  // Weeks run Monday to Sunday, newest column on the right.
  const last = new Date(end + 3 * 3600_000)
  const monday = new Date(Date.UTC(last.getUTCFullYear(), last.getUTCMonth(), last.getUTCDate()) - ((last.getUTCDay() + 6) % 7) * DAY)
  const start = monday.getTime() - (weeks - 1) * 7 * DAY
  const total = Object.values(days).reduce((a, b) => a + b, 0)
  const max = Math.max(1, ...Object.values(days))
  const columns = Array.from({ length: weeks }, (_, w) =>
    Array.from({ length: 7 }, (_, d) => {
      const t = start + (w * 7 + d) * DAY
      const key = new Date(t).toISOString().slice(0, 10)
      return { key, count: days[key] ?? 0, future: t > last.getTime() }
    })
  )

  return (
    <figure>
      <div className="flex gap-[3px] overflow-x-auto pb-1" role="img" aria-label={`${total} pull requests merged by people in the last ${weeks} weeks`}>
        {columns.map((col, w) => (
          <div key={w} className="grid shrink-0 grid-rows-7 gap-[3px]">
            {col.map(c => (
              <span
                key={c.key}
                title={c.future ? undefined : `${c.key}: ${c.count} merged`}
                className="block size-3 rounded-[2px] md:size-[17px]"
                style={{
                  background: c.future
                    ? 'transparent'
                    : c.count
                      ? `rgba(255,216,43,${0.25 + 0.75 * Math.sqrt(c.count / max)})`
                      : 'rgba(255,255,255,0.05)'
                }}
              />
            ))}
          </div>
        ))}
      </div>
      <figcaption className="mt-3 font-pixel text-[11px] text-[#7d7a74]">
        {total} pull requests merged by people in {weeks} weeks. One square, one day.
      </figcaption>
    </figure>
  )
}
