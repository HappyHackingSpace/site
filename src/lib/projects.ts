// The English copy lives in the projects dictionary, so this list stays the
// single source for English-only callers (llms.txt, MCP) and pages can look up
// a translation by slug.
import type { Dict } from '@/i18n/dict/en'
import { projects as en } from '@/i18n/dict/en/projects'

export type Project = {
  name: string
  repo: string
  summary: string
  // The Kurdish word behind the name, when there is one.
  meaning?: string
  install?: string
  skill?: boolean
}

const gh = (repo: string) => `https://github.com/HappyHackingSpace/${repo}`

export type ProjectSlug = keyof typeof en.tools

/** The repository name, which keys the project's copy in `t.projects.tools`. */
export const projectSlug = (p: Project) => p.repo.slice(p.repo.lastIndexOf('/') + 1) as ProjectSlug

export const projects: Project[] = [
  {
    name: 'vt',
    repo: gh('vt'),
    ...en.tools.vt,
    skill: true
  },
  {
    name: 'sindoq',
    repo: gh('sindoq'),
    ...en.tools.sindoq,
    skill: true
  },
  {
    name: 'gakido',
    repo: gh('gakido'),
    ...en.tools.gakido,
    skill: true
  },
  {
    name: 'dît',
    repo: gh('dit'),
    ...en.tools.dit,
    skill: true
  },
  {
    name: 'funURL',
    repo: gh('funURL'),
    ...en.tools.funURL,
    skill: true
  },
  {
    name: 'pîrebok',
    repo: gh('pirebok'),
    ...en.tools.pirebok,
    install: 'pip install pirebok'
  },
  {
    name: 'metamaska',
    repo: gh('metamaska'),
    ...en.tools.metamaska
  },
  {
    name: 'witness',
    repo: gh('witness'),
    ...en.tools.witness
  },
  {
    name: 'osmctl',
    repo: gh('osmctl'),
    ...en.tools.osmctl
  },
  {
    name: 'hush',
    repo: gh('hush'),
    ...en.tools.hush
  },
  {
    name: 'awesome-hackathon',
    repo: gh('awesome-hackathon'),
    ...en.tools['awesome-hackathon']
  }
]

/** The tools with their summaries and glosses in the reader's language. */
export const localProjects = (t: Dict): Project[] =>
  projects.map(p => {
    const copy: { summary: string; meaning?: string } = t.projects.tools[projectSlug(p)]
    return { ...p, summary: copy.summary, meaning: copy.meaning }
  })

export const skillsInstall = '/plugin marketplace add happyhackingspace/skills'
// The skills repository's page on this site.
export const skillsRepo = '/projects/skills'
