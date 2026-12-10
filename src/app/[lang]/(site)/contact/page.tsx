import type { Metadata } from 'next'
import Link from '@/i18n/link'
import type { Dict } from '@/i18n/dict/en'
import { getT } from '@/i18n/server'
import { PageHeader } from '@/components/page-header'
import { org } from '@/lib/organization'

export async function generateMetadata(): Promise<Metadata> {
  const { t } = await getT()
  return t.people.contact.meta
}

// The channels themselves live elsewhere; this is the one place that lists them all.
// Brand names stay as they are; only the descriptive labels are translated.
const channels = (l: Dict['people']['contact']['channels']): ['talk' | 'watch' | 'follow' | 'build', [string, string][]][] => [
  ['talk', [[l.whatsapp, 'https://join.happyhacking.space'], ['Discord', 'https://discord.happyhacking.space']]],
  ['watch', [['YouTube', 'https://www.youtube.com/@HappyHackingSpace'], ['Kick', 'https://kick.com/happyhackingspace'], ['Twitch', 'https://www.twitch.tv/happyhackingspace'], [l.podcast, 'https://open.spotify.com/show/1E5mumdvCogGGVoibPkytq']]],
  ['follow', [['X', 'https://x.com/happyhackings'], ['Bluesky', 'https://bsky.app/profile/happyhackingspace.bsky.social'], ['Mastodon', 'https://mastodon.social/@happyhackingspace'], ['Instagram', 'https://www.instagram.com/happyhackingspace'], ['LinkedIn', 'https://www.linkedin.com/company/happyhackingspace'], ['TikTok', 'https://www.tiktok.com/@happyhackingspace'], ['Reddit', 'https://www.reddit.com/r/HappyHackingSpace/']]],
  ['build', [['GitHub', 'https://github.com/happyhackingspace'], ['Hugging Face', 'https://huggingface.co/happyhackingspace'], ['GIPHY', 'https://giphy.com/channel/happyhackingspace']]]
]

export default async function ContactPage() {
  const { t } = await getT()
  const c = t.people.contact
  return (
    <>
      <PageHeader path="/contact" title={c.title} lead={c.lead} />
      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-6 px-5 pt-16 md:grid-cols-2">
        <a href={`mailto:${org.email}`} className="group rounded-xl border border-flag/50 bg-flag/[0.06] p-6">
          <p className="font-pixel text-[12px] text-flag">{c.email.title}</p>
          <p className="mt-4 break-all font-dot text-[clamp(1.25rem,3.4vw,2.8rem)] font-black leading-none text-flag">{org.email}</p>
          <p className="mt-4 text-dust">{c.email.body}</p>
        </a>
        <div className="rounded-xl border border-white/10 p-6">
          <p className="font-pixel text-[12px] text-flag">{c.post.title}</p>
          <address className="mt-4 text-lg not-italic leading-snug">
            {org.legalName}
            {org.address.lines.map(l => (
              <span key={l} className="block">{l}</span>
            ))}
          </address>
          <Link href="/visit" className="mt-4 inline-block font-pixel text-[12px] text-dust underline decoration-white/20 underline-offset-4 hover:text-white">
            {c.post.visit}
          </Link>
        </div>
      </section>
      <section className="mx-auto grid grid-cols-1 max-w-7xl gap-10 px-5 pt-20 sm:grid-cols-2 lg:grid-cols-4">
        {channels(c.channels).map(([group, list]) => (
          <div key={group}>
            <h2 className="font-pixel text-[12px] text-ash">{c.groups[group]}</h2>
            <ul className="mt-3 border-t border-white/[0.08]">
              {list.map(([label, href]) => (
                <li key={href}>
                  <a href={href} className="flex justify-between border-b border-white/[0.08] py-3 hover:text-flag">
                    {label}
                    <span aria-hidden className="font-pixel text-[11px] text-ash">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
    </>
  )
}
