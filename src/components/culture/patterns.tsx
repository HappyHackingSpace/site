import Link from '@/i18n/link'

export type Pattern = { name: string; body: string; href: string }

/** The hackerspace patterns HHS keeps, each pointing at where it lives on the site. */
export function Patterns({ items, caption }: { items: Pattern[]; caption: string }) {
  return (
    <figure className="rounded-xl border border-white/10 bg-void p-6">
      <ul className="grid gap-3 sm:grid-cols-2">
        {items.map(p => (
          <li key={p.name}>
            <Link href={p.href} className="group block h-full rounded-lg border border-white/10 p-4 hover:border-flag/50">
              <span className="flex items-center gap-2 text-white">
                <span className="size-2 bg-flag" aria-hidden />
                {p.name}
              </span>
              <span className="mt-2 block text-sm leading-snug text-dust group-hover:text-chalk">{p.body}</span>
            </Link>
          </li>
        ))}
      </ul>
      <figcaption className="mt-5 max-w-md text-sm text-dust">{caption}</figcaption>
    </figure>
  )
}
