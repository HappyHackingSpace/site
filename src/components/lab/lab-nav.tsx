import Image from 'next/image'
import Link from 'next/link'
import { links } from '@/lib/links'
import { Key, Shortcuts } from './shortcuts'

const items = [
  { href: '/events', label: 'Events', key: 'E' },
  { href: '/projects', label: 'Projects', key: 'P' },
  { href: '/team', label: 'People' },
  { href: '/rules', label: 'Rules' },
  { href: '/about', label: 'About' }
]

export function LabNav({ tone = 'light' }: { tone?: 'light' | 'clear' }) {
  return (
    <header
      className={`sticky top-0 z-40 ${tone === 'light' ? 'border-b border-rule bg-paper/80 backdrop-blur-md' : ''}`}
    >
      <Shortcuts map={{ e: '/events', p: '/projects', j: links.join }} />
      <nav className="mx-auto flex h-16 max-w-6xl items-center gap-8 px-5 text-sm">
        <Link href="/lab/console" className="flex items-center gap-2.5 font-medium">
          <Image src="/flag.svg" alt="" width={30} height={25} priority />
          Happy Hacking Space
        </Link>
        <ul className="hidden items-center gap-6 text-graphite md:flex">
          {items.map(i => (
            <li key={i.href}>
              <Link href={i.href} className="hover:text-ink">
                {i.label}
                {i.key && <Key>{i.key}</Key>}
              </Link>
            </li>
          ))}
        </ul>
        <a href={links.join} className="ml-auto rounded-full bg-ink px-4 py-2 font-medium text-paper hover:bg-ink/85">
          Join
          <Key>J</Key>
        </a>
      </nav>
    </header>
  )
}
