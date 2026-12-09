import type { Metadata } from 'next'
import { GeistSans } from 'geist/font/sans'
import { GeistMono } from 'geist/font/mono'
import { Instrument_Serif } from 'next/font/google'
import './globals.css'

const serif = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  variable: '--font-instrument-serif'
})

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
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${serif.variable}`}>
      <body className="min-h-dvh">{children}</body>
    </html>
  )
}
