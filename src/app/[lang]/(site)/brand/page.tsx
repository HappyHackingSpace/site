import type { Metadata } from 'next'
import Image from 'next/image'
import Link from '@/i18n/link'
import { fmt, rich } from '@/i18n/rich'
import { getT } from '@/i18n/server'
import { LifeField } from '@/components/life/life-field'
import { PageHeader } from '@/components/page-header'
import { Label, Section, button, text } from '@/components/ui'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.policy.brand.meta
}

const logos = [
  { src: '/flag.svg', key: 'flagColor', bg: 'bg-mortar' },
  { src: '/flag-bw.svg', key: 'flagWhite', bg: 'bg-basalt' },
  { src: '/hhs-white.png', key: 'wordmarkWhite', bg: 'bg-basalt' },
  { src: '/hhs-black.png', key: 'wordmarkBlack', bg: 'bg-mortar' }
] as const

// Kept in step with the @theme tokens in globals.css. Token names are not translated.
const colors = [
  { name: 'Flag', hex: '#FFD82B', note: 'flag' },
  { name: 'Night', hex: '#0A0A0B', note: 'night' },
  { name: 'Mortar', hex: '#EFE9DC', note: 'mortar' },
  { name: 'Dust', hex: '#A9A59D', note: 'dust' },
  { name: 'Ash', hex: '#7D7A74', note: 'ash' }
] as const

// Samples are brand lines and terminal text, shown as is in every language.
const type = [
  { name: 'Doto', role: 'doto', className: 'font-dot text-5xl font-black text-flag', sample: 'happy hacking.' },
  { name: 'Departure Mono', role: 'departure', className: 'font-pixel text-2xl', sample: 'guest@hhs:~$ next' },
  { name: 'Geist', role: 'geist', className: 'text-3xl font-semibold tracking-tight', sample: 'Hack. Craft. Explore.' }
] as const

export default async function BrandPage() {
  const { t, city } = await getT()
  const c = t.policy.brand
  return (
    <>
      <PageHeader path="/brand" title={c.title} lead={c.lead}>
        <a href="/downloads/hhs-branding.zip" download className={button.primary}>
          {c.download}
        </a>
      </PageHeader>

      <Section title={c.logos.title}>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {logos.map(l => (
            <li key={l.src}>
              <a href={l.src} download className="group block">
                <div className={`flex aspect-[4/3] items-center justify-center rounded-xl border border-white/10 ${l.bg}`}>
                  <Image src={l.src} alt={c.logos[l.key].label} width={160} height={132} className="h-24 w-auto object-contain" />
                </div>
                <p className="mt-3 text-sm text-dust group-hover:text-white">{c.logos[l.key].download}</p>
              </a>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title={c.alive.title}
        lead={c.alive.body}
        action={
          <Link href="/culture#emblem" className={`text-dust ${text.link}`}>
            {c.alive.why}
          </Link>
        }
      >
        <div className="relative h-80 overflow-hidden rounded-xl border border-white/10">
          <LifeField align={0.5} />
        </div>
      </Section>

      <Section title={c.colors.title}>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {colors.map(color => (
            <li key={color.name}>
              <div className="aspect-[4/3] rounded-xl border border-white/10" style={{ background: color.hex }} />
              <p className="mt-3 font-medium">{color.name}</p>
              <Label>{color.hex}</Label>
              <p className="mt-1 text-sm text-dust">{fmt(c.colors.notes[color.note], { city })}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section title={c.type.title}>
        <ul className="border-t border-white/[0.08]">
          {type.map(face => (
            <li key={face.name} className="grid grid-cols-1 gap-4 border-b border-white/[0.08] py-8 md:grid-cols-[16rem_1fr]">
              <div>
                <p className="font-medium">{face.name}</p>
                <p className="text-sm text-dust">{c.type.roles[face.role]}</p>
              </div>
              <p className={`min-w-0 ${face.className}`}>{face.sample}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section
        title={c.stickers.title}
        lead={rich(c.stickers.body, {
          a: chunk => <Link href="/stickers" className={text.link}>{chunk}</Link>
        })}
      />
    </>
  )
}
