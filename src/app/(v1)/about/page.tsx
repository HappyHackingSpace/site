import type { Metadata } from 'next'
import { PageHeader } from '@/components/page-header'
import { org, registry, identityStatement } from '@/lib/organization'
import { links } from '@/lib/links'

export const metadata: Metadata = {
  title: 'About',
  description: 'Happy Hacking Space is a nonprofit hackerspace in Diyarbakır, Türkiye.'
}

export default function AboutPage() {
  return (
    <>
      <PageHeader
        title="A home for hackers in Mesopotamia"
        lead="Hackers, crafters and explorers who build things together in Diyarbakır and online, since 2022."
      />
      <div className="mx-auto grid max-w-6xl gap-16 px-5 pt-16 lg:grid-cols-[1fr_22rem]">
        <div className="prose-hhs text-lg">
          <h2>What we mean by hacking</h2>
          <p>
            Hacking is exploring the edges of what is possible with a playful
            spirit. It is taking things apart to see how they work, building
            the thing nobody asked for, and sharing what you learned along the way.
          </p>
          <h2>What happens here</h2>
          <ul>
            <li>HHS Weekly, every Tuesday at 19:00, in the space and online.</li>
            <li>Open Source Fridays on Discord, where we pick a project and ship.</li>
            <li>Workshops on Git, Docker, 3D printing, AI and electronics.</li>
            <li>Clubs for books, games, sports, English and competitive programming.</li>
            <li>Open-source security tools, built and maintained by members.</li>
          </ul>
          <h2>Who it is for</h2>
          <p>
            Anyone who wants to learn. You do not need experience, a degree or
            a laptop full of tools. Bring curiosity and read our three rules.
          </p>
          <p>
            <a href={links.join}>Join the community</a> to get the invite for the next meetup.
          </p>
        </div>
        <aside id="legal" className="h-fit space-y-5 rounded-xl border border-seam bg-wall p-6 text-sm">
          <h2 className="font-medium">Legal</h2>
          <p className="text-dust">{identityStatement}</p>
          <dl className="space-y-4">
            <div>
              <dt className="text-dust">Legal name</dt>
              <dd className="mt-1">{org.legalName}</dd>
            </div>
            <div>
              <dt className="text-dust">Registry</dt>
              <dd className="mt-1 font-pixel">{registry}</dd>
            </div>
            <div>
              <dt className="text-dust">Address</dt>
              <dd className="mt-1">
                {org.address.lines.map(l => (
                  <span key={l} className="block">{l}</span>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-dust">Email</dt>
              <dd className="mt-1">
                <a href={`mailto:${org.email}`} className="hover:text-flag">{org.email}</a>
              </dd>
            </div>
          </dl>
        </aside>
      </div>
    </>
  )
}
