import Link from 'next/link'
import Image from 'next/image'
import { org, identityStatement } from '@/lib/organization'
import { links, socials } from '@/lib/links'

const groups = [
  {
    title: 'Community',
    items: [
      { href: '/events', label: 'Events' },
      { href: links.join, label: 'Join' },
      { href: links.blog, label: 'Blog' }
    ]
  },
  {
    title: 'Build',
    items: [
      { href: '/projects', label: 'Projects' },
      { href: links.github, label: 'GitHub' },
      { href: '/brand', label: 'Brand' },
      { href: '/llms.txt', label: 'llms.txt' }
    ]
  },
  {
    title: 'Organization',
    items: [
      { href: '/about', label: 'About' },
      { href: '/rules', label: 'Rules' },
      { href: '/team', label: 'Team' },
      { href: '/about#legal', label: 'Legal' }
    ]
  }
]

export function Footer() {
  return (
    <footer className="mt-32 border-t border-seam bg-wall/40">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-[1.4fr_repeat(3,1fr)]">
        <div className="space-y-4 text-sm text-dust">
          <Image src="/flag.svg" alt="Happy Hacking Space" width={40} height={33} />
          <p className="max-w-xs">{identityStatement}</p>
          <address className="not-italic leading-relaxed">
            {org.address.lines.map(line => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
            <a href={`mailto:${org.email}`} className="mt-2 block text-mortar hover:text-flag">
              {org.email}
            </a>
          </address>
        </div>
        {groups.map(group => (
          <div key={group.title}>
            <h2 className="mb-4 text-sm font-medium">{group.title}</h2>
            <ul className="space-y-2.5 text-sm text-dust">
              {group.items.map(item => (
                <li key={item.label}>
                  <Link href={item.href} className="hover:text-mortar">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 border-t border-seam px-5 py-6 text-xs text-dust">
        <p>Happy hacking from Diyarbakır.</p>
        <ul className="flex gap-5">
          {socials.map(s => (
            <li key={s.label}>
              <a href={s.href} rel="me noopener" className="hover:text-mortar">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
