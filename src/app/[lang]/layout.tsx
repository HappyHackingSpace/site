import type { Metadata } from 'next'
import { Noto_Sans_Arabic } from 'next/font/google'
import { GeistSans } from 'geist/font/sans'
import { Doto } from 'next/font/google'
import localFont from 'next/font/local'
import { Suspense } from 'react'
import { EasterEggs } from '@/components/easter-eggs'
import { Snow } from '@/components/snow'
import { flag } from '@/lib/flags'
import { LiveProvider } from '@/components/live/live'
import { TerminalMount } from '@/components/terminal/terminal-mount'
import { I18nProvider } from '@/i18n/client'
import { locales, localeInfo } from '@/i18n/locales'
import { getT } from '@/i18n/server'
import '../globals.css'


// A dot-matrix face: display type made of the same cells as the Life grid.
const doto = Doto({ subsets: ['latin', 'latin-ext'], weight: '900', variable: '--font-doto' })
// Only code blocks and key hints use the mono face, so it must not compete with the hero for bandwidth.
const geistMono = localFont({
  src: '../../../node_modules/geist/dist/fonts/geist-mono/GeistMono-Variable.woff2',
  variable: '--font-geist-mono',
  weight: '100 900',
  preload: false,
  fallback: ['ui-monospace', 'monospace']
})
// Sorani, Southern Kurdish, Hawrami, Arabic and Persian. Not preloaded: only
// pages in those languages ever draw a glyph from it.
const arabic = Noto_Sans_Arabic({ subsets: ['arabic'], weight: ['400', '500', '600', '700'], variable: '--font-arabic', preload: false })

export async function generateMetadata(): Promise<Metadata> {
  const { t, city } = await getT()
  return {
    metadataBase: new URL('https://happyhacking.space'),
    title: {
      default: 'Happy Hacking Space',
      template: '%s | Happy Hacking Space'
    },
    description: t.common.siteDescription.replace('{city}', city),
    alternates: {
      types: { 'application/rss+xml': '/feed.xml', 'text/calendar': '/events.ics' }
    }
  }
}

// Built ahead: the languages most visitors use. The others render on first visit
// and are cached from then on, which keeps builds from multiplying by 17.
const PREBUILT = ['en', 'kmr', 'tr']

export function generateStaticParams() {
  return PREBUILT.map(lang => ({ lang }))
}

export default async function RootLayout({ children }: LayoutProps<'/[lang]'>) {
  const { lang, t } = await getT()
  return (
    <html lang={lang} dir={localeInfo(lang).dir} className={`${GeistSans.variable} ${geistMono.variable} ${doto.variable} ${arabic.variable}`}>
      <body className="min-h-dvh">
        <I18nProvider lang={lang} t={t.client}>
        <LiveProvider>
          {children}
          <Suspense fallback={null}>
            <TerminalMount />
          </Suspense>
        </LiveProvider>
        </I18nProvider>
        <EasterEggs first={flag(1)} />
        <Snow />
      </body>
    </html>
  )
}
