import Image from 'next/image'
import Link from '@/i18n/link'
import { links } from '@/lib/links'
import { Key, Shortcuts } from '@/components/shortcuts'
import { TerminalButton } from '@/components/terminal/terminal'
import { DoorDot, OnAirDot } from '@/components/live/live'
import { MobileMenu } from '@/components/site/mobile-menu'
import { LanguagePicker } from '@/components/i18n/language-picker'
import { getT } from '@/i18n/server'
import type { Dict } from '@/i18n/dict/en'

const items = [
  { href: '/events', label: 'events', key: 'E' },
  { href: '/projects', label: 'projects', key: 'P' },
  { href: '/live', label: 'live', key: 'L' },
  { href: '/team', label: 'team' },
  { href: '/rules', label: 'rules' },
  { href: '/visit', label: 'visit' },
  { href: '/about', label: 'about' }
] satisfies { href: string; label: keyof Dict['client']['nav']; key?: string }[]

/** `overlay` floats over a full-bleed hero; `bar` sticks to the top of inner pages. */
export async function SiteNav({ variant = 'bar' }: { variant?: 'overlay' | 'bar' }) {
  const { t, href } = await getT()
  const nav = t.client.nav
  return (
    <header
      className={
        variant === 'overlay'
          ? 'absolute inset-x-0 top-0 z-40'
          : 'sticky top-0 z-40 border-b border-white/[0.08] bg-basalt/80 backdrop-blur-md'
      }
    >
      <Shortcuts map={{ e: href('/events'), p: href('/projects'), l: href('/live'), j: links.join }} />
      <nav className={`mx-auto flex max-w-7xl items-center gap-7 px-5 text-sm ${variant === 'overlay' ? 'h-20' : 'h-16'}`}>
        <Link href="/" aria-label={nav.home} className="shrink-0">
          <Image src="/flag.svg" alt="" width={variant === 'overlay' ? 56 : 40} height={variant === 'overlay' ? 47 : 33} priority />
        </Link>
        <span className={`hidden font-pixel text-[11px] text-ash ${variant === 'bar' ? 'xl:inline-flex' : ''}`}>
          <DoorDot />
        </span>
        <ul className="ms-auto hidden items-center gap-6 text-dust lg:flex">
          {items.map(i => (
            <li key={i.href}>
              <Link href={i.href} className="hover:text-white">
                {nav[i.label]}
                {i.href === '/live' && <OnAirDot />}
                {i.key && <Key>{i.key}</Key>}
              </Link>
            </li>
          ))}
        </ul>
        <LanguagePicker className="ms-auto lg:ms-0" />
        <TerminalButton className="hidden font-pixel text-[12px] text-dust hover:text-flag sm:block">
          $_ <Key>/</Key>
        </TerminalButton>
        <a href={links.join} className="rounded-full border border-white/20 px-4 py-2 font-medium hover:border-flag hover:text-flag max-sm:ms-auto">
          {nav.join}
          <Key>J</Key>
        </a>
        <MobileMenu />
      </nav>
    </header>
  )
}
