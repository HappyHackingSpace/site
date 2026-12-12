import type { Metadata } from 'next'
import NextLink from 'next/link'
import './globals.css'

export const metadata: Metadata = { title: 'Not found | Happy Hacking Space' }

// Only reached for files and API paths that do not exist; every page path has a
// language and gets that language's 404 instead.
export default function GlobalNotFound() {
  return (
    <html lang="en">
      <body className="grid min-h-dvh place-items-center bg-basalt text-mortar">
        <p className="font-pixel text-sm">
          404. <NextLink href="/" className="text-flag underline">happyhacking.space</NextLink>
        </p>
      </body>
    </html>
  )
}
