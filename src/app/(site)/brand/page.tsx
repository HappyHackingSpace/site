import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { LifeField } from '@/components/life/life-field'
import { PageHeader } from '@/components/page-header'

export const metadata: Metadata = { title: 'Brand', description: 'Happy Hacking Space logos, colors, type and stickers.' }

const logos = [
  { src: '/flag.svg', label: 'Flag, color', bg: 'bg-[#efe9dc]' },
  { src: '/flag-bw.svg', label: 'Flag, white', bg: 'bg-[#0a0a0b]' },
  { src: '/hhs-white.png', label: 'Wordmark, white', bg: 'bg-[#0a0a0b]' },
  { src: '/hhs-black.png', label: 'Wordmark, black', bg: 'bg-[#efe9dc]' }
]

// Kept in step with the @theme tokens in globals.css.
const colors = [
  { name: 'Flag', hex: '#FFD82B', note: 'The one accent. Live cells, links, the flag itself.' },
  { name: 'Night', hex: '#0A0A0B', note: 'Background.' },
  { name: 'Mortar', hex: '#EFE9DC', note: 'Text, after the lime between Diyarbakır’s basalt stones.' },
  { name: 'Dust', hex: '#A9A59D', note: 'Secondary text.' },
  { name: 'Ash', hex: '#7D7A74', note: 'Labels and metadata.' }
]

const type = [
  { name: 'Doto', role: 'Display. A dot-matrix face built from the same cells as the Game of Life.', className: 'font-dot text-5xl font-black text-flag', sample: 'happy hacking.' },
  { name: 'Departure Mono', role: 'Labels, times, the terminal.', className: 'font-pixel text-2xl', sample: 'guest@hhs:~$ next' },
  { name: 'Geist', role: 'Everything you read.', className: 'text-3xl font-semibold tracking-tight', sample: 'Hack. Craft. Explore.' }
]

export default function BrandPage() {
  return (
    <>
      <PageHeader path="/brand" title="Brand" lead="Logos, colors and type for anyone making something with or about HHS. Use them freely; keep the flag yellow.">
        <a href="/downloads/hhs-branding.zip" download className="rounded-full bg-flag px-5 py-2.5 font-medium text-[#0a0a0b] hover:bg-white">
          Download everything (.zip)
        </a>
      </PageHeader>

      <section className="mx-auto max-w-7xl px-5 pt-16">
        <h2 className="text-2xl font-semibold tracking-tight">Logos</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {logos.map(l => (
            <li key={l.src}>
              <a href={l.src} download className="group block">
                <div className={`flex aspect-[4/3] items-center justify-center rounded-xl border border-white/10 ${l.bg}`}>
                  <Image src={l.src} alt={l.label} width={160} height={132} className="h-24 w-auto object-contain" />
                </div>
                <p className="mt-3 text-sm text-[#a9a59d] group-hover:text-white">Download {l.label.toLowerCase()}</p>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-5 pt-20 lg:grid-cols-[1fr_1.3fr]">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight">The flag is alive</h2>
          <p className="mt-3 text-[#a9a59d]">
            On the web, the flag is drawn in Game of Life cells and launches gliders, the hacker emblem. Use the cell version for screens and
            motion; use the vector flag for print.
          </p>
          <Link href="/culture#emblem" className="mt-4 inline-block font-pixel text-[12px] text-flag hover:underline">why gliders</Link>
        </div>
        <div className="relative h-80 overflow-hidden rounded-xl border border-white/10">
          <LifeField align={0.5} />
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="text-2xl font-semibold tracking-tight">Colors</h2>
        <ul className="mt-6 grid gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {colors.map(c => (
            <li key={c.name}>
              <div className="aspect-[4/3] rounded-xl border border-white/10" style={{ background: c.hex }} />
              <p className="mt-3 font-medium">{c.name}</p>
              <p className="font-pixel text-[12px] text-[#7d7a74]">{c.hex}</p>
              <p className="mt-1 text-sm text-[#a9a59d]">{c.note}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="text-2xl font-semibold tracking-tight">Type</h2>
        <ul className="mt-6 border-t border-white/[0.08]">
          {type.map(t => (
            <li key={t.name} className="grid gap-4 border-b border-white/[0.08] py-8 md:grid-cols-[16rem_1fr]">
              <div>
                <p className="font-medium">{t.name}</p>
                <p className="text-sm text-[#a9a59d]">{t.role}</p>
              </div>
              <p className={t.className}>{t.sample}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-7xl px-5 pt-20">
        <h2 className="text-2xl font-semibold tracking-tight">Stickers</h2>
        <p className="mt-3 text-[#a9a59d]">
          <Link href="/stickers" className="text-white underline decoration-flag underline-offset-4">See all the stickers</Link>, then get the real ones at a meetup.
        </p>
      </section>
    </>
  )
}
