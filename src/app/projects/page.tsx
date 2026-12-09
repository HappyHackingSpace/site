import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { CopyCommand } from '@/components/copy-command'
import { projects, skillsInstall, skillsRepo } from '@/lib/projects'
import { links } from '@/lib/links'

export const metadata: Metadata = {
  title: 'Projects',
  description: 'Open-source security, OSINT and AI tools built by the Happy Hacking Space community.'
}

export default function ProjectsPage() {
  return (
    <>
      <PageHeader
        title="Projects"
        lead="Everything we build is open source. Pick one, read the issues, open a pull request. That is the whole onboarding."
      />
      <section className="mx-auto grid max-w-6xl gap-12 px-5 pt-16 lg:grid-cols-[1fr_22rem]">
        <ul className="grid gap-px overflow-hidden rounded-2xl border border-seam bg-seam sm:grid-cols-2">
          {projects.map(p => (
            <li key={p.name} className="bg-basalt">
              <a href={p.repo} className="group flex h-full flex-col p-6 transition-colors hover:bg-wall">
                <span className="font-pixel text-xl transition-colors group-hover:text-flag">{p.name}</span>
                {p.meaning && <span className="mt-1 text-xs text-dust">Kurdish for &ldquo;{p.meaning}&rdquo;</span>}
                <span className="mt-4 text-dust">{p.summary}</span>
                {p.skill && <span className="mt-auto pt-5 text-xs text-flag/80">Has an agent skill</span>}
              </a>
            </li>
          ))}
        </ul>
        <aside className="h-fit space-y-4 rounded-xl border border-seam bg-wall p-6 lg:sticky lg:top-24">
          <h2 className="font-medium">Use them from your agent</h2>
          <p className="text-sm text-dust">
            Install our agent skills in Claude Code. Codex and Gemini CLI are supported too; see the README.
          </p>
          <CopyCommand command={skillsInstall} />
          <a href={skillsRepo} className="block text-sm text-dust hover:text-mortar">Skills on GitHub</a>
          <a href={links.github} className="block text-sm text-dust hover:text-mortar">All repositories</a>
        </aside>
      </section>
    </>
  )
}
