import { NextResponse, type NextRequest } from 'next/server'
import { defaultLocale, isLocale, LOCALE_COOKIE, negotiate } from '@/i18n/locales'

// English lives at unprefixed paths, so old links keep working. Everyone else
// is sent to their language once: by the choice they made, else by the browser.
// Each language version is its own canonical page; the sitemap links them as
// alternates. Sent as a header because the root layout cannot see the path.
const canonical = (res: NextResponse, pathname: string) => {
  res.headers.set('link', `<https://happyhacking.space${pathname === '/' ? '' : pathname.replace(/\/$/, '')}>; rel="canonical"`)
  return res
}

export function proxy(req: NextRequest) {
  const { pathname, search } = req.nextUrl
  const first = pathname.split('/')[1]
  if (isLocale(first) && first !== defaultLocale) return canonical(NextResponse.next(), pathname)

  // Collapse leading slashes so /en//example.com stays on this site.
  const to = (path: string) => NextResponse.redirect(new URL(path.replace(/^\/+/, '/') + search, req.url))
  // Next writes share-image URLs from the internal route, /en included. Serve them
  // as they are: link previews often do not follow a redirect to an image.
  if (first === defaultLocale && /\/(opengraph|twitter)-image(-\w+)?(\/|$)/.test(pathname)) return NextResponse.next()
  if (first === defaultLocale) return to(pathname.slice(3) || '/')
  if (first === 'ku') return to('/kmr' + pathname.slice(3))

  const chosen = req.cookies.get(LOCALE_COOKIE)?.value
  const lang = isLocale(chosen) ? chosen : negotiate(req.headers.get('accept-language'))
  if (lang && lang !== defaultLocale) return to(`/${lang}${pathname === '/' ? '' : pathname}`)

  return canonical(NextResponse.rewrite(new URL(`/${defaultLocale}${pathname}${search}`, req.url)), pathname)
}

export const config = {
  // Pages only: not Next internals, the API, the MCP endpoint or any file with an extension.
  matcher: ['/((?!_next|api|mcp|\\.well-known|.*\\.[a-zA-Z0-9]+$).*)']
}
