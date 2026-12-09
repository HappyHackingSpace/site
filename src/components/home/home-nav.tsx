import Image from 'next/image'
import Link from 'next/link'
import { links } from '@/lib/links'
import { Key, Shortcuts } from '@/components/lab/shortcuts'

const items = [
  { href: '/events', label: 'Events', key: 'E' },
  { href: '/projects', label: 'Projects', key: 'P' },
  { href: '/team', label: 'People' },
  { href: '/rules', label: 'Rules' },
  { href: '/about', label: 'About' }
]

export function HomeNav() {
  return (
    <header className="absolute inset-x-0 top-0 z-40">
      <Shortcuts map={{ e: '/events', p: '/projects', j: links.join }} />
      <nav className="mx-auto flex h-20 max-w-7xl items-center gap-8 px-5 text-sm">
        <Link href="/" aria-label="Happy Hacking Space home">
          <Image src="/flag.svg" alt="" width={56} height={47} priority />
        </Link>
        <ul className="ml-auto hidden items-center gap-7 text-[#a9a59d] md:flex">
          {items.map(i => (
            <li key={i.href}>
              <Link href={i.href} className="hover:text-white">
                {i.label}
                {i.key && <Key>{i.key}</Key>}
              </Link>
            </li>
          ))}
        </ul>
        <a href={links.join} className="ml-auto rounded-full border border-white/20 px-4 py-2 font-medium hover:border-flag hover:text-flag md:ml-0">
          Join
          <Key>J</Key>
        </a>
      </nav>
    </header>
  )
}
