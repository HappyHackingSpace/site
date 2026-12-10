import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { getRepoFile } from '@/lib/github'
import { org } from '@/lib/organization'
import { localRules } from '@/lib/rules'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.policy.conduct.meta
}

export default async function ConductPage() {
  const [text, { t }] = await Promise.all([getRepoFile('.github', 'CODE_OF_CONDUCT.md'), getT()])
  const c = t.policy.conduct
  return (
    <>
      <PageHeader path="/conduct" title={c.title} lead={c.lead} />
      <div className="mx-auto grid grid-cols-1 max-w-7xl gap-12 px-5 pt-16 lg:grid-cols-[20rem_1fr]">
        <aside className="h-fit space-y-6 lg:sticky lg:top-24">
          <div className="rounded-xl border border-flag/50 bg-flag/[0.06] p-6">
            <p className="font-pixel text-[12px] text-flag">{c.report.title}</p>
            <p className="mt-3 text-chalk">
              {rich(
                c.report.body,
                { a: chunk => <a href={`mailto:${org.email}`} className="text-white underline decoration-flag underline-offset-4">{chunk}</a> },
                { email: org.email }
              )}
            </p>
          </div>
          <ol className="space-y-3">
            {localRules(t).map(r => (
              <li key={r.number} className="flex gap-3">
                <span className="font-dot text-2xl font-black leading-none text-flag">{r.number}</span>
                <span className="font-medium">{r.title}</span>
              </li>
            ))}
          </ol>
          <Link href="/rules" className="block font-pixel text-[12px] text-ash hover:text-white">{c.rules}</Link>
        </aside>
        <article className="min-w-0">{text ? <Markdown repo=".github">{text}</Markdown> : <p className="text-dust">{c.unavailable}</p>}</article>
      </div>
    </>
  )
}
