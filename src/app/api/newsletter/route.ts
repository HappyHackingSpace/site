import { isGibberishName, isValidEmail, normalizeEmail, rateLimited } from '@/lib/newsletter'

const LOOPS = 'https://app.loops.so/api/v1/contacts'

export async function POST(req: Request) {
  const key = process.env.LOOPS_API_KEY
  if (!key) return Response.json({ error: 'The newsletter is not set up yet.' }, { status: 503 })
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? 'unknown'
  if (rateLimited(ip)) return Response.json({ error: 'Too many tries. Wait a few minutes.' }, { status: 429 })

  const { name, email, website, ts } = (await req.json().catch(() => ({}))) as Record<string, unknown>
  // Bots fill the hidden field or submit instantly; tell them it worked.
  if (website || (typeof ts === 'number' && Date.now() - ts < 2000)) return Response.json({ ok: true })
  if (!isValidEmail(email)) return Response.json({ error: 'That email address does not look right.' }, { status: 400 })
  if (isGibberishName(name)) return Response.json({ error: 'Please write your name.' }, { status: 400 })

  const contact = { email: normalizeEmail(email), firstName: String(name).trim(), source: 'website', userGroup: 'Newsletter' }
  const headers = { authorization: `Bearer ${key}`, 'content-type': 'application/json' }
  const created = await fetch(`${LOOPS}/create`, { method: 'POST', headers, body: JSON.stringify(contact) })
  if (created.ok) return Response.json({ ok: true })
  // Already on the list: update instead, so signing up twice is not an error.
  const updated = await fetch(`${LOOPS}/update`, { method: 'PUT', headers, body: JSON.stringify(contact) })
  return updated.ok ? Response.json({ ok: true }) : Response.json({ error: 'Signing up failed. Try again later.' }, { status: 502 })
}
