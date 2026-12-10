import Link from '@/i18n/link'
import { Photo } from '@/components/photo'
import { text } from '@/components/ui'

export type Poster = { photo: string; slug: string; title: string; date: string; uses: number }

/**
 * Every poster HHS has made, once each, as pixel tiles that resolve when you
 * point at them. A weekly series reuses one poster, so the count says how many
 * events it announced; the tile opens the latest of them.
 */
export function PosterWall({ posters }: { posters: Poster[] }) {
  return (
    <ul className="grid grid-cols-3 gap-2 sm:grid-cols-5 lg:grid-cols-8">
      {posters.map(p => (
        <li key={p.photo}>
          <Link href={`/events/${p.slug}`} className="group relative block focus-visible:outline-offset-2" aria-label={`${p.title}, ${p.date}`}>
            <Photo src={p.photo} alt="" className="aspect-[4/5] w-full" sizes="(min-width: 1024px) 12vw, (min-width: 640px) 20vw, 33vw" />
            {p.uses > 1 && (
              <span className={`absolute end-1.5 top-1.5 rounded bg-basalt/85 px-1.5 py-0.5 ${text.label} tabular-nums text-flag`}>×{p.uses}</span>
            )}
            <span
              aria-hidden
              dir="auto"
              className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-1 bg-basalt/90 px-2 py-1.5 text-[12px] leading-tight opacity-0 transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
            >
              <span className="line-clamp-2 font-medium">{p.title}</span>
              <span className={`mt-0.5 block ${text.label}`}>{p.date}</span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  )
}
