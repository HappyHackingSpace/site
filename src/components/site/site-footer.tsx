import Image from 'next/image'
import Link from 'next/link'
import { Glider } from '@/components/glider'
import { links, socials } from '@/lib/links'
import { org, registry } from '@/lib/organization'

const pages = [
  ['Events', '/events'],
  ['Projects', '/projects'],
  ['People', '/team'],
  ['Rules', '/rules'],
  ['Visit', '/visit'],
  ['Culture', '/culture'],
  ['About and legal', '/about'],
  ['Brand', '/brand']
]
const machines = [
  ['llms.txt', '/llms.txt'],
  ['events.ics', '/events.ics'],
  ['spaceapi.json', '/spaceapi.json']
]

export function SiteFooter() {
  return (
    <footer className="mx-auto mt-32 max-w-7xl border-t border-white/[0.08] px-5 pb-12 pt-12 text-sm text-[#7d7a74]">
      <div className="grid gap-10 md:grid-cols-[1.5fr_1fr_0.8fr_0.8fr_auto]">
        <div>
          <Image src="/flag.svg" alt="Happy Hacking Space" width={48} height={40} />
          <p className="mt-4 max-w-sm">
            {org.publicName} is the public name of {org.legalName}, a nonprofit association registered in Türkiye ({registry}).
          </p>
        </div>
        <address className="not-italic">
          {org.address.lines.map(l => (
            <span key={l} className="block">{l}</span>
          ))}
          <a href={`mailto:${org.email}`} className="mt-2 block hover:text-white">{org.email}</a>
        </address>
        <ul className="space-y-1.5">
          {pages.map(([label, href]) => (
            <li key={href}>
              <Link href={href} className="hover:text-white">{label}</Link>
            </li>
          ))}
        </ul>
        <ul className="space-y-1.5">
          {socials.map(s => (
            <li key={s.href}>
              <a href={s.href} className="hover:text-white">{s.label}</a>
            </li>
          ))}
          <li>
            <a href={links.join} className="hover:text-white">WhatsApp</a>
          </li>
          {machines.map(([label, href]) => (
            <li key={href}>
              <a href={href} className="font-pixel text-[11px] hover:text-white">{label}</a>
            </li>
          ))}
        </ul>
        <Link href="/culture#emblem" className="flex flex-col items-start gap-3 hover:text-white md:items-end" title="The hacker emblem">
          <Glider />
          <span className="font-pixel text-[11px]">Happy hacking.</span>
        </Link>
      </div>
    </footer>
  )
}
