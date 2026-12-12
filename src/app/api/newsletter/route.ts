import { isGibberishName, isValidEmail, normalizeEmail, rateLimited } from '@/lib/newsletter'

const LOOPS = 'https://app.loops.so/api/v1/contacts'

// Errors are codes; the form shows them in the reader's language.
export async function POST(req: Request) {
  const key = process.env.LOOPS_API_KEY
  if (!key) return Response.json({ error: 'unavailable' }, { status: 503 })
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (rateLimited(ip)) return Response.json({ error: 'rateLimited' }, { status: 429 })

  const { name, email, website, ts } = (await req.json().catch(() => ({}))) as Record<string, unknown>
  // Bots fill the hidden field or submit instantly; tell them it worked.
  if (website || (typeof ts === 'number' && Date.now() - ts < 2000)) return Response.json({ ok: true })
  if (!isValidEmail(email)) return Response.json({ error: 'badEmail' }, { status: 400 })
  // The footer form asks only for an email, so a name is optional; when one is given it must look real.
  const named = typeof name === 'string' && name.trim() !== ''
  if (named && isGibberishName(name)) return Response.json({ error: 'noName' }, { status: 400 })

  const contact = { email: normalizeEmail(email), ...(named && { firstName: String(name).trim() }), source: 'website', userGroup: 'Newsletter' }
  const headers = { authorization: `Bearer ${key}`, 'content-type': 'application/json' }
  const created = await fetch(`${LOOPS}/create`, { method: 'POST', headers, body: JSON.stringify(contact) })
  if (created.ok) return Response.json({ ok: true })
  // Already on the list: update instead, so signing up twice is not an error.
  const updated = await fetch(`${LOOPS}/update`, { method: 'PUT', headers, body: JSON.stringify(contact) })
  return updated.ok ? Response.json({ ok: true }) : Response.json({ error: 'failed' }, { status: 502 })
}
