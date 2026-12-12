import { getOpenIssues } from '@/lib/github'

export async function GET() {
  return Response.json(await getOpenIssues(8))
}
