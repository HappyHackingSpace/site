import type { Metadata } from 'next'
import Link from 'next/link'
import { Markdown } from '@/components/markdown'
import { PageHeader } from '@/components/page-header'
import { getRepoFile } from '@/lib/github'
import { org } from '@/lib/organization'
import { rules } from '@/lib/rules'

export const metadata: Metadata = { title: 'Code of conduct', description: 'How we treat each other at Happy Hacking Space, and how to report a problem.' }

export default async function ConductPage() {
  const text = await getRepoFile('.github', 'CODE_OF_CONDUCT.md')
  return (
    <>
      <PageHeader path="/conduct" title="Code of conduct" lead="The short version is rule #1: be excellent to each other. The long version is below, with how to report a problem." />
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-16 lg:grid-cols-[20rem_1fr]">
        <aside className="h-fit space-y-6 lg:sticky lg:top-24">
          <div className="rounded-xl border border-flag/50 bg-flag/[0.06] p-6">
            <p className="font-pixel text-[12px] text-flag">report a problem</p>
            <p className="mt-3 text-[#cfcabf]">
              Write to <a href={`mailto:${org.email}`} className="text-white underline decoration-flag underline-offset-4">{org.email}</a>, or tell
              any team member in person. Reports are kept confidential.
            </p>
          </div>
          <ol className="space-y-3">
            {rules.map(r => (
              <li key={r.number} className="flex gap-3">
                <span className="font-dot text-2xl font-black leading-none text-flag">{r.number}</span>
                <span className="font-medium">{r.title}</span>
              </li>
            ))}
          </ol>
          <Link href="/rules" className="block font-pixel text-[12px] text-[#7d7a74] hover:text-white">the three rules</Link>
        </aside>
        <article className="min-w-0">{text ? <Markdown repo=".github">{text}</Markdown> : <p className="text-[#a9a59d]">The full text could not be loaded right now.</p>}</article>
      </div>
    </>
  )
}
