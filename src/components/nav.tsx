import Link from 'next/link'
import Image from 'next/image'
import { primaryNav } from '@/lib/nav'
import { links } from '@/lib/links'

export function Nav() {
  return (
    <header className="sticky top-0 z-40 border-b border-seam/70 bg-basalt/75 backdrop-blur-md">
      <nav className="mx-auto flex h-14 max-w-6xl items-center gap-8 px-5">
        <Link href="/" className="flex items-center gap-2.5 font-medium">
          <Image src="/flag.svg" alt="" width={24} height={20} priority />
          <span>Happy Hacking Space</span>
        </Link>
        <ul className="hidden items-center gap-6 text-sm text-dust md:flex">
          {primaryNav.map(item => (
            <li key={item.href}>
              <Link href={item.href} className="transition-colors hover:text-mortar">
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <a
          href={links.join}
          className="ml-auto rounded-full bg-mortar px-4 py-1.5 text-sm font-medium text-basalt transition-colors hover:bg-flag"
        >
          Join the community
        </a>
      </nav>
    </header>
  )
}
