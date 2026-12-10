import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js'
import { WebStandardStreamableHTTPServerTransport } from '@modelcontextprotocol/sdk/server/webStandardStreamableHttp.js'
import { z } from 'zod'
import { getDoor } from '@/lib/door'
import { formatDate, getPast, getUpcoming, plainText, type HHSEvent } from '@/lib/events'
import { getOpenIssues, getOwnRepos } from '@/lib/github'
import { links } from '@/lib/links'
import { org } from '@/lib/organization'
import { rules } from '@/lib/rules'
import { fold } from '@/lib/text'
import { getStream } from '@/lib/stream'

const site = 'https://happyhacking.space'
const text = (value: unknown) => ({ content: [{ type: 'text' as const, text: typeof value === 'string' ? value : JSON.stringify(value, null, 2) }] })
const event = (e: HHSEvent) => ({
  title: e.title,
  starts: formatDate(e.start, { dateStyle: 'full', timeStyle: 'short' }) + ' (Diyarbakır, UTC+3)',
  where: e.location,
  url: `${site}/events/${e.slug}`
})

function server() {
  const s = new McpServer({ name: 'happy-hacking-space', version: '1.0.0' })
  s.registerTool(
    'upcoming_events',
    { description: 'Upcoming Happy Hacking Space events in Diyarbakır and online, soonest first.', inputSchema: { limit: z.number().int().min(1).max(20).default(5) } },
    async ({ limit }) => text((await getUpcoming()).slice(0, limit).map(event))
  )
  s.registerTool(
    'search_events',
    { description: 'Search every past and upcoming event by words in its title or description.', inputSchema: { query: z.string().min(2) } },
    async ({ query }) => {
      const q = fold(query)
      const all = [...(await getUpcoming()), ...(await getPast())]
      return text(all.filter(e => fold(`${e.title} ${plainText(e.body)}`).includes(q)).slice(0, 15).map(event))
    }
  )
  s.registerTool('list_projects', { description: 'Open-source repositories the community builds, with stars and descriptions.' }, async () =>
    text((await getOwnRepos()).filter(r => !r.archived).map(r => ({ name: r.name, description: r.description, stars: r.stars, language: r.language, url: `${site}/projects/${r.name}` })))
  )
  s.registerTool('open_issues', { description: 'Unclaimed open issues across the community repositories, newcomer-friendly first.' }, async () =>
    text(await getOpenIssues(10))
  )
  s.registerTool('rules', { description: 'The three rules of Happy Hacking Space.' }, async () => text(rules.map(r => ({ number: r.number, title: r.title, meaning: r.body }))))
  s.registerTool('space_status', { description: 'Whether someone is in the space right now (from the door lock), whether the community is streaming, and what happens next.' }, async () => {
    const [door, upcoming, stream] = await Promise.all([getDoor(), getUpcoming(), getStream()])
    return text({
      door: door.state === 'unknown' ? 'no signal' : door.stale ? `last reported ${door.state}, but the report is old` : door.state,
      streaming: stream.live ? { title: stream.title, viewers: stream.viewers, watch: `${site}/live` } : false,
      next_event: upcoming[0] ? event(upcoming[0]) : null
    })
  })
  s.registerTool('how_to_join', { description: 'How to join and visit Happy Hacking Space.' }, async () =>
    text({ join: links.join, visit: `${site}/visit`, address: org.address.lines.join(', '), email: org.email, cost: 'free, no application' })
  )
  return s
}

// Stateless: each request gets its own server, so no session is kept between calls.
async function handle(req: Request) {
  const transport = new WebStandardStreamableHTTPServerTransport({ sessionIdGenerator: undefined, enableJsonResponse: true })
  await server().connect(transport)
  return transport.handleRequest(req)
}

export const POST = handle
export const GET = handle
export const DELETE = handle
