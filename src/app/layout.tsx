import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Doto, Instrument_Serif } from 'next/font/google'
import { Suspense } from 'react'
import { EasterEggs } from '@/components/easter-eggs'
import { LiveProvider } from '@/components/live/live'
import { TerminalMount } from '@/components/terminal/terminal-mount'
import './globals.css'

const serif = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--font-instrument-serif'
})

// A dot-matrix face: display type made of the same cells as the Life grid.
const doto = Doto({ subsets: ['latin', 'latin-ext'], weight: ['700', '900'], variable: '--font-doto' })

export const metadata: Metadata = {
  metadataBase: new URL('https://happyhacking.space'),
  title: {
    default: 'Happy Hacking Space',
    template: '%s | Happy Hacking Space'
  },
  description:
    'A nonprofit hackerspace in Diyarbakır. Open-source security tools, events, hackathons and workshops, open to anyone who wants to learn.'
}

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${serif.variable} ${doto.variable}`}>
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
