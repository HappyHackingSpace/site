import Link from '@/i18n/link'
import { getT } from '@/i18n/server'
import { localRules } from '@/lib/rules'

export const linkClass = 'text-white underline decoration-flag underline-offset-4'

/** The three rules as numbered links, for pages that point people to them. */
export async function RulesList() {
  const { t } = await getT()
  return (
    <ol className="grid gap-px overflow-hidden rounded-xl border border-white/10 bg-white/10">
      {localRules(t).map(r => (
        <li key={r.number} className="bg-basalt">
          <Link href={r.href} className="group flex items-baseline gap-4 p-5">
            <span className="font-dot text-3xl font-black leading-none text-flag">{r.number}</span>
            <span className="text-lg font-medium group-hover:text-flag">{r.title}</span>
          </Link>
        </li>
      ))}
    </ol>
  )
}
