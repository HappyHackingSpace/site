import { getUpcoming } from '@/lib/events'
import { projects, skillsInstall } from '@/lib/projects'
import { rules } from '@/lib/rules'
import { identityStatement } from '@/lib/organization'
import { links } from '@/lib/links'

// Plain-text map of the site for language models (https://llmstxt.org).
export async function GET() {
  const site = 'https://happyhacking.space'
  const upcoming = await getUpcoming()
  const body = `# Happy Hacking Space

> A nonprofit hackerspace in Diyarbakır, Türkiye. Open-source security tools, weekly meetups, workshops and talks, open to anyone who wants to learn.

${identityStatement}

## Rules

${rules.map(r => `${r.number}. ${r.title}: ${r.body}`).join('\n')}

## Upcoming events

${upcoming.map(e => `- [${e.title}](${site}/events/${e.slug}): ${e.start.toISOString()}, ${e.location}`).join('\n')}

## Projects

${projects.map(p => `- [${p.name}](${p.repo}): ${p.summary}`).join('\n')}

Agent skills for these tools: \`${skillsInstall}\`

## Pages

- [Events](${site}/events): all upcoming and past events
- [Projects](${site}/projects)
- [Rules](${site}/rules)
- [Team](${site}/team)
- [About and legal](${site}/about)
- [Join the community](${links.join})
`
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } })
}
