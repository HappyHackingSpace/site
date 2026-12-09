import type { Metadata } from 'next'
import Image from 'next/image'
import { PageHeader } from '@/components/page-header'

export const metadata: Metadata = { title: 'Brand', description: 'Happy Hacking Space logos and colors.' }

const logos = [
  { src: '/flag.svg', label: 'Flag, color', bg: 'bg-mortar' },
  { src: '/flag-bw.svg', label: 'Flag, white', bg: 'bg-basalt' },
  { src: '/hhs-white.png', label: 'Wordmark, white', bg: 'bg-basalt' },
  { src: '/hhs-black.png', label: 'Wordmark, black', bg: 'bg-mortar' }
]

// Kept in step with the @theme tokens in globals.css.
const colors = [
  { name: 'Flag', hex: '#FFD82B', note: 'The one accent. Use it sparingly.' },
  { name: 'Basalt', hex: '#0D0F12', note: 'Background, after the city walls.' },
  { name: 'Wall', hex: '#15181D', note: 'Raised surfaces.' },
  { name: 'Seam', hex: '#262B33', note: 'Lines and borders.' },
  { name: 'Mortar', hex: '#EBE7DF', note: 'Text.' },
  { name: 'Dust', hex: '#8B919A', note: 'Secondary text.' }
]

export default function BrandPage() {
  return (
    <>
      <PageHeader title="Brand" lead="Logos and colors for anyone making something with or about HHS." />
      <section className="mx-auto max-w-6xl px-5 pt-16">
        <h2 className="mb-6 text-xl font-semibold">Logos</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {logos.map(l => (
            <li key={l.src}>
              <a href={l.src} download className="group block">
                <div className={`flex aspect-[4/3] items-center justify-center rounded-xl border border-seam ${l.bg}`}>
                  <Image src={l.src} alt={l.label} width={160} height={132} className="h-24 w-auto object-contain" />
                </div>
                <p className="mt-3 text-sm text-dust group-hover:text-mortar">Download {l.label.toLowerCase()}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto max-w-6xl px-5 pt-20">
        <h2 className="mb-6 text-xl font-semibold">Colors</h2>
        <ul className="grid gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {colors.map(c => (
            <li key={c.name}>
              <div className="aspect-square rounded-xl border border-seam" style={{ background: c.hex }} />
              <p className="mt-3 font-medium">{c.name}</p>
              <p className="font-pixel text-xs text-dust">{c.hex}</p>
              <p className="mt-1 text-xs text-dust">{c.note}</p>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-xl text-dust">
          Type is Geist for text and Departure Mono for dates, numbers and project names.
        </p>
      </section>
    </>
  )
}
