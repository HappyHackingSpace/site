import { getRepos } from '@/lib/github'
import { og, ogSize } from '@/lib/og'

export const size = ogSize
export const contentType = 'image/png'
export const alt = 'Happy Hacking Space project'

export default async function Image({ params }: { params: Promise<{ repo: string }> }) {
  const { repo } = await params
  const r = (await getRepos()).find(x => x.name.toLowerCase() === repo.toLowerCase())
  return og({ kicker: `$ man ${repo}${r ? `, ${r.stars} stars` : ''}`, title: r?.name ?? repo, sub: r?.description ?? undefined })
}
