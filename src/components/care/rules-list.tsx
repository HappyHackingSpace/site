import Link from '@/i18n/link'
import { getT } from '@/i18n/server'
import { Num, Panel } from '@/components/ui'
import { localRules } from '@/lib/rules'

/** The three rules as numbered links, for pages that point people to them. */
export async function RulesList() {
  const { t } = await getT()
  return (
    <ol className="grid gap-3">
      {localRules(t).map(r => (
        <Panel key={r.number} as="li">
          <Link href={r.href} className="group flex items-baseline gap-4">
            <Num className="text-3xl">{r.number}</Num>
            <span className="min-w-0 text-lg font-medium group-hover:text-flag">{r.title}</span>
          </Link>
        </Panel>
      ))}
    </ol>
  )
}
