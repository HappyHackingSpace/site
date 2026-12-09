import type { Metadata } from 'next'
import Link from 'next/link'
import { PageHeader } from '@/components/page-header'
import { rules } from '@/lib/rules'

export const metadata: Metadata = {
  title: 'Rules',
  description: 'The three rules of Happy Hacking Space, and the hacker ethic they come from.'
}

// Levy's six principles (Hackers, 1984) and the two the Chaos Computer Club added.
const ethic = [
  ['Access to computers, and anything that might teach you how the world works, should be unlimited and total.', 'Steven Levy, 1984'],
  ['All information should be free.', 'Steven Levy, 1984'],
  ['Mistrust authority. Promote decentralization.', 'Steven Levy, 1984'],
  ['Hackers should be judged by their hacking, not by degrees, age, race or position.', 'Steven Levy, 1984'],
  ['You can create art and beauty on a computer.', 'Steven Levy, 1984'],
  ['Computers can change your life for the better.', 'Steven Levy, 1984'],
  ["Don't litter other people's data.", 'Chaos Computer Club'],
  ['Make public data available, protect private data.', 'Chaos Computer Club']
]

export default function RulesPage() {
  return (
    <>
      <PageHeader
        path="/rules"
        title="Three rules"
        lead="The rulebook is short on purpose. Remember these and you know how things work here."
      />
      <ol>
        {rules.map((r, i) => (
          <li
            key={r.number}
            className={`border-b border-white/[0.08] ${i === 1 ? 'bg-flag text-[#0a0a0b]' : ''}`}
          >
            <div className="mx-auto grid max-w-7xl items-end gap-8 px-5 py-20 md:grid-cols-[auto_1fr] md:gap-16 md:py-28">
              <span aria-hidden className={`font-dot text-[clamp(9rem,22vw,18rem)] font-black leading-[0.75] ${i === 1 ? '' : 'text-flag'}`}>
                {r.number}
              </span>
              <div className="pb-2">
                <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
                  <span className="sr-only">Rule {r.number}: </span>
                  {r.title}
                </h2>
                <p className={`mt-6 max-w-xl text-xl leading-relaxed ${i === 1 ? 'text-black/75' : 'text-[#a9a59d]'}`}>{r.body}</p>
                <Link href={r.href} className={`mt-8 inline-block font-pixel text-[12px] underline underline-offset-4 ${i === 1 ? 'decoration-black/30 hover:decoration-black' : 'text-[#7d7a74] decoration-white/20 hover:text-white'}`}>
                  open the poster and print it
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ol>

      <section className="mx-auto max-w-7xl px-5 pt-28">
        <div className="grid gap-10 md:grid-cols-[1fr_1.4fr]">
          <div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] font-semibold leading-none tracking-[-0.04em]">Where the rules come from</h2>
            <p className="mt-5 text-[17px] leading-relaxed text-[#a9a59d]">
              &ldquo;Be excellent to each other&rdquo; and do-ocracy are how hackerspaces like Noisebridge have run for years. Underneath
              them sits the older hacker ethic: Steven Levy wrote it down in 1984, and the Chaos Computer Club added two lines about data
              that matter even more to a space that builds security tools.
            </p>
            <Link href="/culture#ethic" className="mt-5 inline-block font-pixel text-[12px] text-[#7d7a74] underline decoration-white/20 underline-offset-4 hover:text-white">
              the story behind it
            </Link>
          </div>
          <ol className="border-t border-white/[0.08]">
            {ethic.map(([line, who], i) => (
              <li key={line} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-white/[0.08] py-4">
                <span className="font-pixel text-[12px] text-flag">{String(i + 1).padStart(2, '0')}</span>
                <span>
                  <span className="text-lg leading-snug">{line}</span>
                  <span className="block font-pixel text-[11px] text-[#7d7a74]">{who}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
