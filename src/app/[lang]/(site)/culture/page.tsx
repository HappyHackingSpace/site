import { CuneiformClock } from '@/components/culture/cuneiform-clock'
import type { Metadata } from 'next'
import Link from '@/i18n/link'
import { PegDrum } from '@/components/home/peg-drum'
import { LifeSandbox } from '@/components/life/life-sandbox'
import { PageHeader } from '@/components/page-header'
import { lineage } from '@/lib/culture'

export const metadata: Metadata = {
  title: 'Culture',
  description: 'The hacker emblem, the hacker ethic, and the long line of makers in Mesopotamia that Happy Hacking Space belongs to.'
}

const h2 = 'text-[clamp(2rem,4.2vw,3.25rem)] font-semibold leading-[1] tracking-[-0.04em]'
const p = 'text-[17px] leading-relaxed text-dust'

function Chapter({ id, kicker, title, children, aside }: { id: string; kicker: string; title: string; children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto grid max-w-7xl scroll-mt-24 gap-10 px-5 pt-28 lg:grid-cols-[0.85fr_1.15fr]">
      <div>
        <p className="font-pixel text-[12px] text-flag">{kicker}</p>
        <h2 className={`mt-4 ${h2}`}>{title}</h2>
        <div className={`mt-6 space-y-4 ${p}`}>{children}</div>
      </div>
      {aside && <div>{aside}</div>}
    </section>
  )
}

export default function CulturePage() {
  return (
    <>
      <PageHeader
        path="/culture"
        title="Hacker culture"
        lead="Hackerspaces did not start with us, and hacking did not start with computers. This is the line we stand in, and the symbols we carry."
      />

      <nav aria-label="Chapters" className="mx-auto max-w-7xl overflow-x-auto px-5 pt-10">
        <ol className="flex gap-px rounded-xl border border-white/10 bg-white/10">
          {lineage.map((l, i) => (
            <li key={l.when} className="min-w-44 flex-1 bg-basalt first:rounded-l-xl last:rounded-r-xl">
              <a href={`#${l.id}`} className="group block h-full p-4">
                <span className="font-dot text-2xl font-black text-flag">{l.when}</span>
                <span className="mt-2 block text-sm leading-snug text-dust group-hover:text-white">{l.what}</span>
                <span className="sr-only">Chapter {i + 1}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <Chapter id="emblem" kicker="the hacker emblem" title="Five cells that walk forever." aside={<LifeSandbox />}>
        <p>
          In 1970 Martin Gardner&rsquo;s column in <em>Scientific American</em> introduced John Conway&rsquo;s Game of Life: a grid where each
          cell lives or dies by counting its neighbours. Two rules, no player, endless behaviour.
        </p>
        <p>
          One shape, the glider, moves one cell diagonally every four generations, forever. In 2003 Eric S. Raymond proposed it as the hacker
          emblem: Life was born around the same time as the Internet and Unix, and the glider is what hackers find beautiful about all
          three. Simple rules, surprising results.
        </p>
        <p>
          Nobody owns it. Anyone who shares the culture can use it, with one condition Raymond spelled out: it marks people who build, not
          people who break in. You will find it in our footer and running behind our home page.
        </p>
        <p className="text-mortar">Run the board. Then load the glider gun and watch the emblem being born.</p>
      </Chapter>

      <Chapter id="jazari" kicker="amid, 1206" title="The first programmable machine in this city." aside={<PegDrum />}>
        <p>
          Ismail al-Jazari served the Artuqid court of Diyar Bakr for about twenty-five years. His <em>Book of Knowledge of Ingenious
          Mechanical Devices</em> was finished in Amid, the city now called Diyarbakır, in 1206. It describes fifty machines, from water
          clocks to automata, each with instructions so that someone else could build it.
        </p>
        <p>
          One machine was a boat of automaton musicians. Pegs on a turning drum lifted levers that played them, so moving the pegs changed
          the rhythm. It is arguably one of the first programmable machines. Publishing how it worked is the part we recognise most.
        </p>
      </Chapter>

      <Chapter id="procedure" kicker="~1800 BC" title="&ldquo;This is the procedure.&rdquo;" aside={<CuneiformClock />}>
        <p>
          Downriver on the Tigris and Euphrates, Babylonian scribes worked out problems on clay tablets, step by step, in base 60. Many end
          with the same line: &ldquo;This is the procedure.&rdquo; In 1972 Donald Knuth read them as algorithms, general methods written for
          anyone to follow.
        </p>
        <p>Base 60 is still on your wrist: sixty seconds, sixty minutes. Mesopotamia has been writing procedures for a while.</p>
      </Chapter>

      <Chapter id="hack" kicker="1955" title="Hacking meant tinkering. It still does.">
        <p>
          The word first shows up in the minutes of MIT&rsquo;s Tech Model Railroad Club on 5 April 1955: anyone &ldquo;working or hacking on
          the electrical system&rdquo; should turn the power off first. A hack was a clever, playful piece of work.
        </p>
        <p>
          That is the meaning in our name. When we say happy hacking, we mean taking something apart to see how it works and putting it back
          better. Richard Stallman says he coined &ldquo;happy hacking&rdquo; as a farewell: may you have happy hacking.
        </p>
      </Chapter>

      <Chapter id="ethic" kicker="1984" title="The hacker ethic.">
        <p>
          Steven Levy wrote down what the first hackers believed: access to anything that teaches you how the world works should be
          unlimited, information should be free, judge people by their hacking and nothing else, and computers can make art and change lives.
          The Chaos Computer Club added two lines: don&rsquo;t litter other people&rsquo;s data, and make public data available while
          protecting private data.
        </p>
        <p>
          Our <Link href="/rules" className="text-white underline decoration-flag underline-offset-4">three rules</Link> sit on top of this,
          and the full ethic is listed there.
        </p>
      </Chapter>

      <Chapter id="spaces" kicker="2007" title="Hackerspaces, as a pattern.">
        <p>
          At the 24th Chaos Communication Congress in Berlin, Jens Ohlig and Lars Weiler presented hackerspace design patterns: how to keep
          a space sustainable, independent, regular, and creatively chaotic. Spaces opened around the world after it.
        </p>
        <p>
          &ldquo;Be excellent to each other&rdquo; and do-ocracy come from that same tradition, through spaces like Noisebridge. HHS is the
          one in Diyarbakır, and the <Link href="/events" className="text-white underline decoration-flag underline-offset-4">regular weekly meetup</Link> is
          the pattern we keep.
        </p>
      </Chapter>
    </>
  )
}
