import Image from 'next/image'
import Link from 'next/link'
import { links } from '@/lib/links'
import { Key, Shortcuts } from '@/components/shortcuts'
import { TerminalButton } from '@/components/terminal/terminal'
import { DoorDot, OnAirDot } from '@/components/live/live'
import { MobileMenu } from '@/components/site/mobile-menu'

const items = [
  { href: '/events', label: 'Events', key: 'E' },
  { href: '/projects', label: 'Projects', key: 'P' },
  { href: '/live', label: 'Live', key: 'L' },
  { href: '/team', label: 'People' },
  { href: '/rules', label: 'Rules' },
  { href: '/visit', label: 'Visit' },
  { href: '/about', label: 'About' }
]

/** `overlay` floats over a full-bleed hero; `bar` sticks to the top of inner pages. */
export function SiteNav({ variant = 'bar' }: { variant?: 'overlay' | 'bar' }) {
  return (
    <header
      className={
        variant === 'overlay'
          ? 'absolute inset-x-0 top-0 z-40'
          : 'sticky top-0 z-40 border-b border-white/[0.08] bg-basalt/80 backdrop-blur-md'
      }
    >
      <Shortcuts map={{ e: '/events', p: '/projects', l: '/live', j: links.join }} />
      <nav className={`mx-auto flex max-w-7xl items-center gap-7 px-5 text-sm ${variant === 'overlay' ? 'h-20' : 'h-16'}`}>
        <Link href="/" aria-label="Happy Hacking Space home" className="shrink-0">
          <Image src="/flag.svg" alt="" width={variant === 'overlay' ? 56 : 40} height={variant === 'overlay' ? 47 : 33} priority />
        </Link>
        <span className={`hidden font-pixel text-[11px] text-ash ${variant === 'bar' ? 'xl:inline-flex' : ''}`}>
          <DoorDot />
        </span>
        <ul className="ml-auto hidden items-center gap-6 text-dust lg:flex">
          {items.map(i => (
            <li key={i.href}>
              <Link href={i.href} className="hover:text-white">
                {i.label}
                {i.href === '/live' && <OnAirDot />}
                {i.key && <Key>{i.key}</Key>}
              </Link>
            </li>
          ))}
        </ul>
        <TerminalButton className="ml-auto hidden font-pixel text-[12px] text-dust hover:text-flag sm:block lg:ml-0">
          $_ <Key>/</Key>
        </TerminalButton>
        <a href={links.join} className="rounded-full border border-white/20 px-4 py-2 font-medium hover:border-flag hover:text-flag max-sm:ml-auto">
          Join
          <Key>J</Key>
        </a>
        <MobileMenu />
      </nav>
    </header>
  )
}
