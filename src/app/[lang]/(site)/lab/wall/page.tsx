import { notFound } from 'next/navigation'
import { WallReview, type Candidate } from '@/components/home/wall-review'
import { getContributors } from '@/lib/github'
import { alumni, board, members } from '@/lib/team'
import { ghId, photoCandidates, photoId, teamId, wallState } from '@/lib/wall'

export const metadata = { title: 'Review the photo wall', robots: { index: false } }

// A local tool, not a page: it reads the private photo archive on this machine.
export default async function WallReviewPage() {
  if (process.env.NODE_ENV !== 'development') notFound()
  const contributors = await getContributors()
  const candidates: Candidate[] = [
    ...photoCandidates.map(p => ({ id: photoId(p), kind: 'photo' as const, src: `/api/wall-review/photo?id=${encodeURIComponent(p)}`, name: p.split('/')[0].replace(/^\d+-/, '').replaceAll('-', ' ') })),
    ...[...board, ...members, ...alumni].filter(m => m.avatar).map(m => ({ id: teamId(m.name), kind: 'team' as const, src: m.avatar, name: m.name })),
    ...contributors.map(c => ({ id: ghId(c.login), kind: 'contributor' as const, src: `${c.avatar}&s=160`, name: `@${c.login}` }))
  ]
  return <WallReview candidates={candidates} initial={wallState.approved} />
}
