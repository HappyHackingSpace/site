import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { Doto } from 'next/font/google'
import localFont from 'next/font/local'
import { Suspense } from 'react'
import { EasterEggs } from '@/components/easter-eggs'
import { LiveProvider } from '@/components/live/live'
import { TerminalMount } from '@/components/terminal/terminal-mount'
import './globals.css'


// A dot-matrix face: display type made of the same cells as the Life grid.
const doto = Doto({ subsets: ['latin', 'latin-ext'], weight: '900', variable: '--font-doto' })
// Only code blocks and key hints use the mono face, so it must not compete with the hero for bandwidth.
const geistMono = localFont({
  src: '../../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2',
  variable: '--font-geist-mono',
  weight: '100 900',
  preload: false,
  fallback: ['ui-monospace', 'monospace']
})

export const metadata: Metadata = {
  metadataBase: new URL('https://happyhacking.space'),
  title: {
    default: 'Happy Hacking Space',
    template: '%s | Happy Hacking Space'
  },
  description:
    'A nonprofit hackerspace in Diyarbakır. Open-source security tools, events, hackathons and workshops, open to anyone who wants to learn.',
  alternates: {
    types: { 'application/rss+xml': '/feed.xml', 'text/calendar': '/events.ics' }
  }
}

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${geistMono.variable} ${doto.variable}`}>
      <body className="min-h-dvh">
        <LiveProvider>
          {children}
          <Suspense fallback={null}>
            <TerminalMount />
          </Suspense>
        </LiveProvider>
        <EasterEggs />
      </body>
    </html>
  )
}
